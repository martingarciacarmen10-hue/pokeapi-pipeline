// Cliente del back de Spring. Solo se usa en el servidor (frontmatter de las páginas).

export const API_URL: string = (
  (globalThis as any).process?.env?.API_URL ??
  (import.meta as any).env?.API_URL ??
  'http://localhost:8080/api/v1'
).replace(/\/$/, '');

// ---------- Tipos (iguales que los DTO del back) ----------
export interface Ability { id: number; name: string; description: string | null }
export interface Pokemon {
  id: number;
  name: string;
  imagenUrl: string | null;
  type: string | null;
  trainerId: number | null;
  abilities: Ability[];
}
export interface Trainer { id: number; name: string; hometown: string | null; pokemons: Pokemon[] }
export interface Stats {
  id: number; hp: number; attack: number; defense: number; speed: number;
  height: number | null; weight: number | null; pokemonId: number;
}
export interface Summary { id: number; name: string; totalPokemons: number; types: string[] }

// ---------- Peticiones ----------
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, `No se puede conectar con el back (${API_URL}). ¿Está arrancado?`);
  }
  if (!res.ok) {
    let message = res.statusText;
    try {
      const data = await res.json();
      message = data.message || data.error || message; // Spring: server.error.include-message=always
    } catch { /* la respuesta no era JSON */ }
    throw new ApiError(res.status, message);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const get = <T>(path: string) => request<T>('GET', path);
export const send = <T = unknown>(method: 'POST' | 'PUT' | 'DELETE', path: string, body?: unknown) =>
  request<T>(method, path, body);

// ---------- Utilidades ----------
export function errorText(e: unknown): string {
  if (e instanceof ApiError) return e.status === 0 ? e.message : `${e.status} · ${e.message}`;
  return 'Error inesperado';
}

/** Parámetro de la URL para mostrar un aviso tras redirigir: ?msg=... o ?error=... */
export const q = (key: 'msg' | 'error', text: string) => `${key}=${encodeURIComponent(text)}`;

/** Solo deja pasar ids numéricos (evita colar rutas raras en las peticiones al back). */
export function idOf(value: unknown): string {
  const s = String(value ?? '');
  if (!/^\d+$/.test(s)) throw new ApiError(400, 'Id no válido');
  return s;
}

/** Número de un campo de formulario; vacío => null */
export function numOrNull(value: unknown): number | null {
  const s = String(value ?? '').trim().replace(',', '.');
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** id de entrenador => nombre, para enseñar de quién es cada Pokémon */
export async function trainerNames(): Promise<Map<number, string>> {
  const trainers = await get<Trainer[]>('/trainers');
  return new Map(trainers.map((t) => [t.id, t.name]));
}

export const ownerLabel = (p: Pokemon, names: Map<number, string>) =>
  p.trainerId == null ? null : names.get(p.trainerId) ?? `Entrenador #${p.trainerId}`;

/** "Eléctrico" -> "electrico" (para la clase CSS del tipo) */
export const typeSlug = (type: string | null | undefined) =>
  (type ?? 'sin-tipo').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '-');

export const MAX_POKEMONS = 6;
