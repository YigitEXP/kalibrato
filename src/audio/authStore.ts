export interface LocalUser {
  id: string;
  name: string;
  email: string;
  createdAtIso: string;
}

interface StoredAccount extends LocalUser {
  saltHex: string;
  hashHex: string;
}

const ACCOUNTS_KEY = 'kalibrato_accounts_v1';
const ACTIVE_SESSION_KEY = 'kalibrato_active_user_v1';

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function fromHex(hex: string): Uint8Array<ArrayBuffer> {
  const buf = new ArrayBuffer(hex.length / 2);
  const view = new Uint8Array(buf);
  for (let i = 0; i < view.length; i++) {
    view[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return view;
}

async function hashPassword(password: string, salt: Uint8Array<ArrayBuffer>): Promise<string> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const derived = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    256,
  );
  return toHex(new Uint8Array(derived));
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredAccount[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]): void {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // ignore quota issues
  }
}

export function getActiveUser(): LocalUser | null {
  try {
    const id = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!id) return null;
    const acc = loadAccounts().find((a) => a.id === id);
    if (!acc) return null;
    return {
      id: acc.id,
      name: acc.name,
      email: acc.email,
      createdAtIso: acc.createdAtIso,
    };
  } catch {
    return null;
  }
}

export function signOutUser(): void {
  try {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  } catch {
    // ignore
  }
}

export async function registerLocalUser(params: {
  name: string;
  email: string;
  password: string;
}): Promise<{ ok: true; user: LocalUser } | { ok: false; error: 'email_exists' | 'invalid_input' | 'crypto_unavailable' }> {
  const name = params.name.trim();
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (name.length < 2 || !email.includes('@') || password.length < 6) {
    return { ok: false, error: 'invalid_input' };
  }
  if (!window.crypto?.subtle) {
    return { ok: false, error: 'crypto_unavailable' };
  }

  const accounts = loadAccounts();
  if (accounts.some((a) => a.email === email)) {
    return { ok: false, error: 'email_exists' };
  }

  const saltBuf = new ArrayBuffer(16);
  const salt = new Uint8Array(saltBuf);
  crypto.getRandomValues(salt);
  const hashHex = await hashPassword(password, salt);

  const account: StoredAccount = {
    id: crypto.randomUUID ? crypto.randomUUID() : `u_${Date.now()}`,
    name,
    email,
    createdAtIso: new Date().toISOString(),
    saltHex: toHex(salt),
    hashHex,
  };

  accounts.push(account);
  saveAccounts(accounts);
  localStorage.setItem(ACTIVE_SESSION_KEY, account.id);

  return {
    ok: true,
    user: {
      id: account.id,
      name: account.name,
      email: account.email,
      createdAtIso: account.createdAtIso,
    },
  };
}

export async function loginLocalUser(params: {
  email: string;
  password: string;
}): Promise<{ ok: true; user: LocalUser } | { ok: false; error: 'invalid_credentials' | 'crypto_unavailable' }> {
  const email = params.email.trim().toLowerCase();
  if (!window.crypto?.subtle) {
    return { ok: false, error: 'crypto_unavailable' };
  }

  const accounts = loadAccounts();
  const acc = accounts.find((a) => a.email === email);
  if (!acc) return { ok: false, error: 'invalid_credentials' };

  const salt = fromHex(acc.saltHex);
  const computed = await hashPassword(params.password, salt);
  if (computed !== acc.hashHex) {
    return { ok: false, error: 'invalid_credentials' };
  }

  localStorage.setItem(ACTIVE_SESSION_KEY, acc.id);
  return {
    ok: true,
    user: {
      id: acc.id,
      name: acc.name,
      email: acc.email,
      createdAtIso: acc.createdAtIso,
    },
  };
}
