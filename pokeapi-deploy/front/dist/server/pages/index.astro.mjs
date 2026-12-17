import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BMJEaMJq.mjs';
import 'piccolore';
import { s as send, q, e as errorText, g as get, $ as $$Layout, M as MAX_POKEMONS, a as typeSlug } from '../chunks/Layout_CLExcXXC.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  if (Astro2.request.method === "POST") {
    const form = await Astro2.request.formData();
    try {
      await send("POST", "/trainers", {
        name: String(form.get("name") ?? "").trim(),
        hometown: String(form.get("hometown") ?? "").trim() || null
      });
      return Astro2.redirect(`/?${q("msg", "Entrenador creado")}`);
    } catch (e) {
      return Astro2.redirect(`/?${q("error", errorText(e))}`);
    }
  }
  let trainers = [];
  let error = Astro2.url.searchParams.get("error");
  try {
    trainers = await get("/trainers");
  } catch (e) {
    error = errorText(e);
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Entrenadores", "active": "trainers", "msg": Astro2.url.searchParams.get("msg"), "error": error }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page-head"> <div> <h1>Entrenadores</h1> <p class="muted">Relación 1:n: un entrenador puede tener hasta ${MAX_POKEMONS} Pokémon.</p> </div> </div> <div class="two-col"> <section> ${trainers.length === 0 ? renderTemplate`<p class="empty">No hay entrenadores todavía.</p>` : renderTemplate`<div class="grid wide"> ${trainers.map((t) => renderTemplate`<article class="card trainer-card"> <h3><a${addAttribute(`/trainers/${t.id}`, "href")}>${t.name}</a></h3> <p class="muted">${t.hometown ?? "Sin ciudad"} · ${t.pokemons.length}/${MAX_POKEMONS} Pokémon</p> <div class="chips"> ${t.pokemons.length === 0 ? renderTemplate`<span class="muted">Sin Pokémon</span>` : t.pokemons.map((p) => renderTemplate`<a${addAttribute(`chip badge type-${typeSlug(p.type)}`, "class")}${addAttribute(`/pokemons/${p.id}`, "href")}>${p.name}</a>`)} </div> </article>`)} </div>`} </section> <aside class="panel"> <h2>Nuevo entrenador</h2> <form method="post" class="form"> <label>Nombre
<input name="name" required maxlength="45" placeholder="Ash Ketchum"> </label> <label>Ciudad
<input name="hometown" maxlength="45" placeholder="Pueblo Paleta"> </label> <button type="submit">Crear entrenador</button> </form> </aside> </div> ` })}`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/index.astro", void 0);

const $$file = "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
