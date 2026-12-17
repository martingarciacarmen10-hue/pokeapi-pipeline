import { e as createComponent, m as maybeRenderHead, g as addAttribute, r as renderTemplate, h as createAstro } from './astro/server_BMJEaMJq.mjs';
import 'piccolore';
import 'clsx';
import { a as typeSlug } from './Layout_CLExcXXC.mjs';

const $$Astro = createAstro();
const $$PokemonCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PokemonCard;
  const { pokemon, owner } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a class="card pokemon"${addAttribute(`/pokemons/${pokemon.id}`, "href")}> <div class="sprite"> ${pokemon.imagenUrl ? renderTemplate`<img${addAttribute(pokemon.imagenUrl, "src")}${addAttribute(pokemon.name, "alt")} width="96" height="96" loading="lazy">` : renderTemplate`<span class="ball big"></span>`} </div> <h3>${pokemon.name}</h3> <span${addAttribute(`badge type-${typeSlug(pokemon.type)}`, "class")}>${pokemon.type ?? "Sin tipo"}</span> <p class="muted">${owner ?? "Salvaje"}</p> </a>`;
}, "/Users/rafaelmancinacastro/Desktop/VEDRUNA/OPTATIVA/Trabajos y actividades/SPRING/pokeAPI-front/src/components/PokemonCard.astro", void 0);

export { $$PokemonCard as $ };
