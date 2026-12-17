import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, l as Fragment } from '../../chunks/astro/server_BMJEaMJq.mjs';
import 'piccolore';
import { i as idOf, q, g as get, t as trainerNames, A as ApiError, e as errorText, $ as $$Layout, o as ownerLabel } from '../../chunks/Layout_CLExcXXC.mjs';
import { $ as $$PokemonCard } from '../../chunks/PokemonCard_BAherwMO.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  let id;
  try {
    id = idOf(Astro2.params.id);
  } catch {
    return Astro2.redirect(`/abilities?${q("error", "Habilidad no v\xE1lida")}`);
  }
  let ability;
  let pokemons = [];
  let names = /* @__PURE__ */ new Map();
  let error = null;
  try {
    const [all, owners, withAbility] = await Promise.all([
      get("/abilities"),
      // GET /abilities
      trainerNames(),
      get(`/abilities/${id}/pokemons`)
      // GET /abilities/{id}/pokemons
    ]);
    ability = all.find((a) => a.id === Number(id));
    names = owners;
    pokemons = withAbility;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) Astro2.response.status = 404;
    error = errorText(e);
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": ability?.name ?? "Habilidad", "active": "abilities", "error": error }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<p class="breadcrumb"><a href="/abilities">← Habilidades</a></p> ${ability && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate` <div class="page-head"> <div> <h1>${ability.name}</h1> <p class="muted">${ability.description ?? "Sin descripci\xF3n"}</p> </div> <span class="chip">${pokemons.length} Pokémon</span> </div> <h2>Pokémon con esta habilidad</h2> ${pokemons.length === 0 ? renderTemplate`<p class="empty">Ningún Pokémon tiene esta habilidad todavía.</p>` : renderTemplate`<div class="grid"> ${pokemons.map((p) => renderTemplate`${renderComponent($$result3, "PokemonCard", $$PokemonCard, { "pokemon": p, "owner": ownerLabel(p, names) })}`)} </div>`}` })}`}` })}`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/abilities/[id].astro", void 0);

const $$file = "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/abilities/[id].astro";
const $$url = "/abilities/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
