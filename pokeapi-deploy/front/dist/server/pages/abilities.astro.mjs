import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_BMJEaMJq.mjs';
import 'piccolore';
import { s as send, q, e as errorText, g as get, $ as $$Layout } from '../chunks/Layout_CLExcXXC.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  if (Astro2.request.method === "POST") {
    const form = await Astro2.request.formData();
    try {
      await send("POST", "/abilities", {
        name: String(form.get("name") ?? "").trim(),
        description: String(form.get("description") ?? "").trim() || null
      });
      return Astro2.redirect(`/abilities?${q("msg", "Habilidad creada")}`);
    } catch (e) {
      return Astro2.redirect(`/abilities?${q("error", errorText(e))}`);
    }
  }
  let abilities = [];
  let error = Astro2.url.searchParams.get("error");
  try {
    abilities = await get("/abilities");
  } catch (e) {
    error = errorText(e);
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Habilidades", "active": "abilities", "msg": Astro2.url.searchParams.get("msg"), "error": error }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="page-head"> <div> <h1>Habilidades</h1> <p class="muted">Relación n:m: una habilidad la pueden tener muchos Pokémon y un Pokémon varias habilidades.</p> </div> </div> <div class="two-col"> <section> ${abilities.length === 0 ? renderTemplate`<p class="empty">No hay habilidades todavía.</p>` : renderTemplate`<div class="grid wide"> ${abilities.map((a) => renderTemplate`<a class="card"${addAttribute(`/abilities/${a.id}`, "href")}> <h3>${a.name}</h3> <p class="muted">${a.description ?? "Sin descripci\xF3n"}</p> </a>`)} </div>`} </section> <aside class="panel"> <h2>Nueva habilidad</h2> <form method="post" class="form"> <label>Nombre
<input name="name" required maxlength="45" placeholder="Static"> </label> <label>Descripción
<input name="description" maxlength="255" placeholder="Qué hace la habilidad"> </label> <button type="submit">Crear habilidad</button> </form> </aside> </div> ` })}`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/abilities/index.astro", void 0);

const $$file = "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/abilities/index.astro";
const $$url = "/abilities";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
