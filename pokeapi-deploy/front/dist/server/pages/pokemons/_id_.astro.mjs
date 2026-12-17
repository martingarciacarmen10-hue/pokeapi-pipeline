import { e as createComponent, k as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, l as Fragment, g as addAttribute } from '../../chunks/astro/server_BMJEaMJq.mjs';
import 'piccolore';
import { i as idOf, q, s as send, n as numOrNull, e as errorText, g as get, A as ApiError, $ as $$Layout, a as typeSlug } from '../../chunks/Layout_CLExcXXC.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  let id;
  try {
    id = idOf(Astro2.params.id);
  } catch {
    return Astro2.redirect(`/pokemons?${q("error", "Pok\xE9mon no v\xE1lido")}`);
  }
  const here = `/pokemons/${id}`;
  if (Astro2.request.method === "POST") {
    const form = await Astro2.request.formData();
    const action = form.get("action");
    try {
      switch (action) {
        case "update":
          await send("PUT", `/pokemons/${id}`, {
            name: String(form.get("name") ?? "").trim(),
            imagenUrl: String(form.get("imagenUrl") ?? "").trim() || null,
            type: String(form.get("type") ?? "").trim() || null
          });
          return Astro2.redirect(`${here}?${q("msg", "Datos guardados")}`);
        case "assign":
          await send("PUT", `/trainers/${idOf(form.get("trainerId"))}/pokemons/${id}`);
          return Astro2.redirect(`${here}?${q("msg", "Entrenador asignado")}`);
        case "addAbility":
          await send("POST", `/pokemons/${id}/abilities/${idOf(form.get("abilityId"))}`);
          return Astro2.redirect(`${here}?${q("msg", "Habilidad a\xF1adida")}`);
        case "removeAbility":
          await send("DELETE", `/pokemons/${id}/abilities/${idOf(form.get("abilityId"))}`);
          return Astro2.redirect(`${here}?${q("msg", "Habilidad quitada")}`);
        case "saveStats": {
          const body = {
            hp: numOrNull(form.get("hp")),
            attack: numOrNull(form.get("attack")),
            defense: numOrNull(form.get("defense")),
            speed: numOrNull(form.get("speed")),
            height: numOrNull(form.get("height")),
            weight: numOrNull(form.get("weight"))
          };
          const exists = form.get("exists") === "1";
          await send(exists ? "PUT" : "POST", `/pokemons/${id}/stats`, body);
          return Astro2.redirect(`${here}?${q("msg", exists ? "Ficha actualizada" : "Ficha creada")}`);
        }
        case "delete":
          await send("DELETE", `/pokemons/${id}`);
          return Astro2.redirect(`/pokemons?${q("msg", "Pok\xE9mon borrado")}`);
      }
    } catch (e) {
      return Astro2.redirect(`${here}?${q("error", errorText(e))}`);
    }
    return Astro2.redirect(here);
  }
  let pokemon = null;
  let stats = null;
  let abilities = [];
  let trainers = [];
  let error = Astro2.url.searchParams.get("error");
  try {
    [pokemon, abilities, trainers] = await Promise.all([
      get(`/pokemons/${id}`),
      // GET /pokemons/{id}
      get("/abilities"),
      // GET /abilities
      get("/trainers")
      // GET /trainers
    ]);
    try {
      stats = await get(`/pokemons/${id}/stats`);
    } catch (e) {
      if (!(e instanceof ApiError && e.status === 404)) throw e;
    }
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) Astro2.response.status = 404;
    error = errorText(e);
  }
  const currentTrainerId = pokemon?.trainerId ?? null;
  const owner = currentTrainerId != null ? trainers.find((t) => t.id === currentTrainerId) : null;
  const ownedIds = new Set((pokemon?.abilities ?? []).map((a) => a.id));
  const availableAbilities = abilities.filter((a) => !ownedIds.has(a.id));
  const pct = (v) => Math.min(100, Math.round(v / 150 * 100));
  const bars = stats ? [
    { label: "PS", value: stats.hp },
    { label: "Ataque", value: stats.attack },
    { label: "Defensa", value: stats.defense },
    { label: "Velocidad", value: stats.speed }
  ] : [];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": pokemon?.name ?? "Pok\xE9mon", "active": "pokemons", "msg": Astro2.url.searchParams.get("msg"), "error": error }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<p class="breadcrumb"><a href="/pokemons">← Pokémon</a></p> ${pokemon && renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": async ($$result3) => renderTemplate` <section class="panel hero" style="margin-bottom: 20px"> <div class="sprite"> ${pokemon.imagenUrl ? renderTemplate`<img${addAttribute(pokemon.imagenUrl, "src")}${addAttribute(pokemon.name, "alt")} width="128" height="128">` : renderTemplate`<span class="ball big"></span>`} </div> <div> <h1>${pokemon.name}</h1> <span${addAttribute(`badge type-${typeSlug(pokemon.type)}`, "class")}>${pokemon.type ?? "Sin tipo"}</span> <p class="muted" style="margin-top: 8px"> ${owner ? renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": async ($$result4) => renderTemplate`Entrenador: <a${addAttribute(`/trainers/${owner.id}`, "href")}>${owner.name}</a>` })}` : pokemon.trainerId != null ? renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": async ($$result4) => renderTemplate`Entrenador #${pokemon.trainerId}` })}` : renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": async ($$result4) => renderTemplate`Salvaje (sin entrenador)` })}`} </p> </div> </section> <div class="two-col"> <div class="stack"> <!-- 1:1 con la ficha de estadísticas --> <section class="panel"> <h2>Estadísticas <span class="muted">(relación 1:1)</span></h2> ${stats ? renderTemplate`${renderComponent($$result3, "Fragment", Fragment, {}, { "default": async ($$result4) => renderTemplate`${bars.map((b) => renderTemplate`<div class="stat"> <span>${b.label}</span> <div class="bar"><span${addAttribute(`width: ${pct(b.value)}%`, "style")}></span></div> <b>${b.value}</b> </div>`)}<div class="facts"> <div><span class="muted">Altura</span><b>${stats.height ?? "\u2014"} m</b></div> <div><span class="muted">Peso</span><b>${stats.weight ?? "\u2014"} kg</b></div> </div> ` })}` : renderTemplate`<p class="empty">Este Pokémon todavía no tiene ficha (el back responde 404).</p>`} <details style="margin-top: 16px"> <summary>${stats ? "Editar ficha" : "Crear ficha"}</summary> <form method="post" class="form"> <input type="hidden" name="action" value="saveStats"> <input type="hidden" name="exists"${addAttribute(stats ? "1" : "0", "value")}> <div class="row"> <label>PS <input name="hp" type="number" min="0" required${addAttribute(stats?.hp ?? "", "value")}></label> <label>Ataque <input name="attack" type="number" min="0" required${addAttribute(stats?.attack ?? "", "value")}></label> <label>Defensa <input name="defense" type="number" min="0" required${addAttribute(stats?.defense ?? "", "value")}></label> <label>Velocidad <input name="speed" type="number" min="0" required${addAttribute(stats?.speed ?? "", "value")}></label> </div> <div class="row"> <label>Altura (m) <input name="height" type="number" step="0.1" min="0"${addAttribute(stats?.height ?? "", "value")}></label> <label>Peso (kg) <input name="weight" type="number" step="0.1" min="0"${addAttribute(stats?.weight ?? "", "value")}></label> </div> <button type="submit">${stats ? "Guardar ficha" : "Crear ficha"}</button> </form> </details> </section> <!-- n:m con las habilidades --> <section class="panel"> <h2>Habilidades <span class="muted">(relación n:m)</span></h2> ${pokemon.abilities.length === 0 ? renderTemplate`<p class="empty">No tiene habilidades.</p>` : renderTemplate`<ul class="list"> ${pokemon.abilities.map((a) => renderTemplate`<li> <span class="what"> <a${addAttribute(`/abilities/${a.id}`, "href")}><b>${a.name}</b></a> <span class="muted">${a.description ?? ""}</span> </span> <form method="post"> <input type="hidden" name="action" value="removeAbility"> <input type="hidden" name="abilityId"${addAttribute(a.id, "value")}> <button type="submit" class="danger small">Quitar</button> </form> </li>`)} </ul>`} <form method="post" class="inline"> <input type="hidden" name="action" value="addAbility"> <label>Añadir habilidad
<select name="abilityId" required> ${availableAbilities.map((a) => renderTemplate`<option${addAttribute(a.id, "value")}>${a.name}</option>`)} </select> </label> <button type="submit"${addAttribute(availableAbilities.length === 0, "disabled")}>Añadir</button> </form> </section> </div> <div class="stack"> <section class="panel"> <h2>Entrenador <span class="muted">(relación 1:n)</span></h2> <form method="post" class="inline"> <input type="hidden" name="action" value="assign"> <label>Asignar a
<select name="trainerId" required> ${trainers.map((t) => renderTemplate`<option${addAttribute(t.id, "value")}${addAttribute(t.id === currentTrainerId, "selected")}> ${t.name} (${t.pokemons.length}/6)
</option>`)} </select> </label> <button type="submit"${addAttribute(trainers.length === 0, "disabled")}>Asignar</button> </form> </section> <section class="panel"> <details> <summary>Editar datos</summary> <form method="post" class="form"> <input type="hidden" name="action" value="update"> <label>Nombre <input name="name" required maxlength="45"${addAttribute(pokemon.name, "value")}></label> <label>Tipo <input name="type" maxlength="45"${addAttribute(pokemon.type ?? "", "value")}></label> <label>URL de la imagen <input name="imagenUrl" type="url" maxlength="255"${addAttribute(pokemon.imagenUrl ?? "", "value")}></label> <button type="submit">Guardar</button> </form> </details> </section> <section class="panel"> <h2>Borrar Pokémon</h2> <p class="muted">Se borran también su ficha y sus habilidades.</p> <form method="post"> <input type="hidden" name="action" value="delete"> <button type="submit" class="danger">Borrar Pokémon</button> </form> </section> </div> </div> ` })}`}` })}`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/pokemons/[id].astro", void 0);

const $$file = "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/pages/pokemons/[id].astro";
const $$url = "/pokemons/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
