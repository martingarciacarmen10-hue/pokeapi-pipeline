import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, l as Fragment, g as addAttribute } from '../../chunks/astro/server_BMJEaMJq.mjs';
import 'piccolore';
import { i as idOf, q, s as send, e as errorText, g as get, t as trainerNames, A as ApiError, M as MAX_POKEMONS, $ as $$Layout, a as typeSlug, o as ownerLabel } from '../../chunks/Layout_CLExcXXC.mjs';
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
    return Astro2.redirect(`/?${q("error", "Entrenador no v\xE1lido")}`);
  }
  const here = `/trainers/${id}`;
  if (Astro2.request.method === "POST") {
    const form = await Astro2.request.formData();
    const action = form.get("action");
    try {
      if (action === "assign") {
        await send("PUT", `/trainers/${id}/pokemons/${idOf(form.get("pokemonId"))}`);
        return Astro2.redirect(`${here}?${q("msg", "Pok\xE9mon asignado al entrenador")}`);
      }
      if (action === "delete") {
        await send("DELETE", `/trainers/${id}`);
        return Astro2.redirect(`/?${q("msg", "Entrenador borrado")}`);
      }
    } catch (e) {
      return Astro2.redirect(`${here}?${q("error", errorText(e))}`);
    }
    return Astro2.redirect(here);
  }
  let trainer = null;
  let summary = null;
  let pokemons = [];
  let allPokemons = [];
  let names = /* @__PURE__ */ new Map();
  let error = Astro2.url.searchParams.get("error");
  try {
    [trainer, summary, pokemons, allPokemons, names] = await Promise.all([
      get(`/trainers/${id}`),
      // GET /trainers/{id}
      get(`/trainers/${id}/summary`),
      // GET /trainers/{id}/summary
      get(`/trainers/${id}/pokemons`),
      // GET /trainers/{id}/pokemons
      get("/pokemons"),
      // para el desplegable de asignar
      trainerNames()
    ]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) Astro2.response.status = 404;
    error = errorText(e);
  }
  const candidates = allPokemons.filter((p) => p.trainerId !== Number(id));
  const full = pokemons.length >= MAX_POKEMONS;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": trainer?.name ?? "Entrenador", "active": "trainers", "msg": Astro2.url.searchParams.get("msg"), "error": error }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<p class="breadcrumb"><a href="/">← Entrenadores</a></p> ${trainer && summary && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate` <div class="page-head"> <div> <h1>${trainer.name}</h1> <p class="muted">${trainer.hometown ?? "Sin ciudad"}</p> </div> <div class="chips"> <span class="chip">${summary.totalPokemons}/${MAX_POKEMONS} Pokémon</span> ${summary.types.map((t) => renderTemplate`<span${addAttribute(`badge type-${typeSlug(t)}`, "class")}>${t}</span>`)} </div> </div> <div class="two-col"> <section> <h2>Sus Pokémon</h2> ${pokemons.length === 0 ? renderTemplate`<p class="empty">Todavía no tiene ningún Pokémon.</p>` : renderTemplate`<div class="grid"> ${pokemons.map((p) => renderTemplate`${renderComponent($$result3, "PokemonCard", $$PokemonCard, { "pokemon": p, "owner": ownerLabel(p, names) })}`)} </div>`} </section> <div class="stack"> <section class="panel"> <h2>Asignar un Pokémon</h2> ${full && renderTemplate`<p class="muted">Ya tiene ${MAX_POKEMONS} Pokémon: el back rechazará más capturas (400).</p>`} <form method="post" class="form"> <input type="hidden" name="action" value="assign"> <label>Pokémon
<select name="pokemonId" required> ${candidates.map((p) => renderTemplate`<option${addAttribute(p.id, "value")}> ${p.name} · ${p.type ?? "sin tipo"} · ${ownerLabel(p, names) ? `de ${ownerLabel(p, names)}` : "salvaje"} </option>`)} </select> </label> <button type="submit"${addAttribute(candidates.length === 0, "disabled")}>Asignar</button> </form> </section> <section class="panel"> <h2>Borrar entrenador</h2> <p class="muted">Si todavía tiene Pokémon, el back responde 409 y no se borra.</p> <form method="post"> <input type="hidden" name="action" value="delete"> <button type="submit" class="danger">Borrar entrenador</button> </form> </section> </div> </div> ` })}`}` })}`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/trainers/[id].astro", void 0);

const $$file = "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/trainers/[id].astro";
const $$url = "/trainers/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
