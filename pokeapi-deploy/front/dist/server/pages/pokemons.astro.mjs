import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BMJEaMJq.mjs';
import 'piccolore';
import { s as send, q, e as errorText, g as get, t as trainerNames, $ as $$Layout, a as typeSlug, o as ownerLabel } from '../chunks/Layout_CLExcXXC.mjs';
import { $ as $$PokemonCard } from '../chunks/PokemonCard_BAherwMO.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  if (Astro2.request.method === "POST") {
    const form = await Astro2.request.formData();
    try {
      const created = await send("POST", "/pokemons", {
        name: String(form.get("name") ?? "").trim(),
        imagenUrl: String(form.get("imagenUrl") ?? "").trim() || null,
        type: String(form.get("type") ?? "").trim() || null
      });
      return Astro2.redirect(`/pokemons/${created.id}?${q("msg", "Pok\xE9mon creado")}`);
    } catch (e) {
      return Astro2.redirect(`/pokemons?${q("error", errorText(e))}`);
    }
  }
  let pokemons = [];
  let names = /* @__PURE__ */ new Map();
  let error = Astro2.url.searchParams.get("error");
  try {
    [pokemons, names] = await Promise.all([get("/pokemons"), trainerNames()]);
  } catch (e) {
    error = errorText(e);
  }
  const types = [...new Set(pokemons.map((p) => p.type).filter((t) => !!t))].sort();
  const selected = Astro2.url.searchParams.get("type");
  const shown = selected ? pokemons.filter((p) => p.type === selected) : pokemons;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Pok\xE9mon", "active": "pokemons", "msg": Astro2.url.searchParams.get("msg"), "error": error }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page-head"> <div> <h1>Pokémon</h1> <p class="muted">${shown.length} de ${pokemons.length} Pokémon</p> </div> <div class="chips"> <a class="chip" href="/pokemons"${addAttribute(selected ? void 0 : "true", "aria-current")}>Todos</a> ${types.map((t) => renderTemplate`<a${addAttribute(`chip badge type-${typeSlug(t)}`, "class")}${addAttribute(`/pokemons?type=${encodeURIComponent(t)}`, "href")}>${t}</a>`)} </div> </div> <div class="two-col"> <section> ${shown.length === 0 ? renderTemplate`<p class="empty">No hay Pokémon que mostrar.</p>` : renderTemplate`<div class="grid"> ${shown.map((p) => renderTemplate`${renderComponent($$result2, "PokemonCard", $$PokemonCard, { "pokemon": p, "owner": ownerLabel(p, names) })}`)} </div>`} </section> <aside class="panel"> <h2>Nuevo Pokémon</h2> <form method="post" class="form"> <label>Nombre
<input name="name" required maxlength="45" placeholder="Pikachu"> </label> <label>Tipo
<input name="type" maxlength="45" placeholder="Electrico"> </label> <label>URL de la imagen
<input name="imagenUrl" type="url" maxlength="255" placeholder="https://..."> </label> <button type="submit">Crear Pokémon</button> </form> </aside> </div> ` })}`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/pokemons/index.astro", void 0);

const $$file = "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/pokemons/index.astro";
const $$url = "/pokemons";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
