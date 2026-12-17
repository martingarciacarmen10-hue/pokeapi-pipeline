import { e as createComponent, n as renderHead, g as addAttribute, r as renderTemplate, o as renderSlot, h as createAstro } from './astro/server_BMJEaMJq.mjs';
import 'piccolore';
import 'clsx';
/* empty css                        */

const API_URL = (globalThis.process?.env?.API_URL ?? "http://backend:8085/api/v1" ?? "http://localhost:8080/api/v1").replace(/\/$/, "");
class ApiError extends Error {
  status;
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
async function request(method, path, body) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body === void 0 ? void 0 : JSON.stringify(body)
    });
  } catch {
    throw new ApiError(0, `No se puede conectar con el back (${API_URL}). ¿Está arrancado?`);
  }
  if (!res.ok) {
    let message = res.statusText;
    try {
      const data = await res.json();
      message = data.message || data.error || message;
    } catch {
    }
    throw new ApiError(res.status, message);
  }
  if (res.status === 204) return void 0;
  return await res.json();
}
const get = (path) => request("GET", path);
const send = (method, path, body) => request(method, path, body);
function errorText(e) {
  if (e instanceof ApiError) return e.status === 0 ? e.message : `${e.status} · ${e.message}`;
  return "Error inesperado";
}
const q = (key, text) => `${key}=${encodeURIComponent(text)}`;
function idOf(value) {
  const s = String(value ?? "");
  if (!/^\d+$/.test(s)) throw new ApiError(400, "Id no válido");
  return s;
}
function numOrNull(value) {
  const s = String(value ?? "").trim().replace(",", ".");
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}
async function trainerNames() {
  const trainers = await get("/trainers");
  return new Map(trainers.map((t) => [t.id, t.name]));
}
const ownerLabel = (p, names) => p.trainerId == null ? null : names.get(p.trainerId) ?? `Entrenador #${p.trainerId}`;
const typeSlug = (type) => (type ?? "sin-tipo").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]+/g, "-");
const MAX_POKEMONS = 6;

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title, active, msg, error } = Astro2.props;
  const links = [
    { key: "trainers", href: "/", label: "Entrenadores" },
    { key: "pokemons", href: "/pokemons", label: "Pok\xE9mon" },
    { key: "abilities", href: "/abilities", label: "Habilidades" }
  ];
  return renderTemplate`<html lang="es"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>${title} · PokéAPI</title>${renderHead()}</head> <body> <header class="topbar"> <div class="wrap"> <a class="brand" href="/"><span class="ball"></span> PokéAPI</a> <nav aria-label="Principal"> ${links.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}${addAttribute(active === l.key ? "page" : void 0, "aria-current")}>${l.label}</a>`)} </nav> </div> </header> <main class="wrap"> ${error && renderTemplate`<p class="flash error" role="alert">${error}</p>`} ${msg && renderTemplate`<p class="flash ok" role="status">${msg}</p>`} ${renderSlot($$result, $$slots["default"])} </main> <footer class="muted">Datos del back: <code>${API_URL}</code></footer> </body></html>`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/layouts/Layout.astro", void 0);

export { $$Layout as $, ApiError as A, MAX_POKEMONS as M, typeSlug as a, errorText as e, get as g, idOf as i, numOrNull as n, ownerLabel as o, q, send as s, trainerNames as t };
