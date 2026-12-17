# pokeAPI-front

Front en **Astro (SSR con Node)** para el back de Spring `pokeAPI`. Enseña las tres relaciones del back:
entrenadores → Pokémon (1:n), Pokémon → ficha de estadísticas (1:1) y Pokémon ↔ habilidades (n:m).

## Cómo arrancarlo

Necesitas Node 20 o superior y el back de Spring arrancado en `http://localhost:8080`.

```bash
npm install
cp .env.example .env     # opcional: solo si tu back no está en localhost:8080
npm run dev              # http://localhost:4321
```

Para producción:

```bash
npm run build
npm start                # node ./dist/server/entry.mjs  (puerto 4321)
```

## Configuración: una sola variable

| Variable   | Para qué sirve                          | Por defecto                    |
|------------|-----------------------------------------|--------------------------------|
| `API_URL`  | URL base del back, **sin barra final**  | `http://localhost:8080/api/v1` |

Con el servidor ya compilado (`npm start`) también se pueden usar `HOST` y `PORT`
(por ejemplo `HOST=0.0.0.0 PORT=4321`). Dentro de un contenedor hace falta `HOST=0.0.0.0`,
y `API_URL` debe apuntar al nombre del servicio del back (por ejemplo `http://backend:8080/api/v1`),
no a `localhost`.

> Es SSR: quien llama al back es el servidor de Node de Astro, **no el navegador**. Por eso
> `API_URL` se lee cuando arranca el servidor (no cuando se compila) y no hace falta CORS.

## Qué página usa qué endpoint

| Página                | Lee (GET)                                                                                 | Escribe                                                                                                                                      |
|-----------------------|-------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| `/` Entrenadores      | `/trainers`                                                                               | `POST /trainers`                                                                                                                             |
| `/trainers/{id}`      | `/trainers/{id}`, `/trainers/{id}/summary`, `/trainers/{id}/pokemons`, `/pokemons`        | `PUT /trainers/{id}/pokemons/{pokemonId}`, `DELETE /trainers/{id}`                                                                           |
| `/pokemons`           | `/pokemons`, `/trainers`                                                                  | `POST /pokemons`                                                                                                                             |
| `/pokemons/{id}`      | `/pokemons/{id}`, `/pokemons/{id}/stats`, `/abilities`, `/trainers`                       | `PUT /pokemons/{id}`, `DELETE /pokemons/{id}`, `POST`/`PUT /pokemons/{id}/stats`, `POST`/`DELETE /pokemons/{id}/abilities/{abilityId}`, `PUT /trainers/{t}/pokemons/{id}` |
| `/abilities`          | `/abilities`                                                                              | `POST /abilities`                                                                                                                            |
| `/abilities/{id}`     | `/abilities`, `/abilities/{id}/pokemons`                                                  | —                                                                                                                                            |

Las rutas son relativas a `API_URL` (que ya incluye `/api/v1`).

## Estructura

```
src/
├── lib/api.ts              # cliente del back, tipos (iguales que los DTO) y utilidades
├── layouts/Layout.astro    # cabecera, avisos (?msg= / ?error=) y pie
├── components/PokemonCard.astro
├── styles/global.css
└── pages/
    ├── index.astro                 # entrenadores
    ├── trainers/[id].astro
    ├── pokemons/index.astro
    ├── pokemons/[id].astro
    ├── abilities/index.astro
    └── abilities/[id].astro
```

Cada formulario hace un `POST` a la propia página; el servidor llama al back y responde con una
redirección (`?msg=` si todo va bien, `?error=` con el mensaje del back si falla). Así los
errores 404, 400 y 409 del back se ven tal cual en pantalla.

## Problemas típicos

- **"No se puede conectar con el back"**: el back no está arrancado o `API_URL` apunta a otro sitio.
- **Salen 404 en las fichas**: es normal, ese Pokémon aún no tiene ficha; se crea desde su página.
- **"Cross-site POST form submissions are forbidden" al enviar un formulario**: Astro compara el origen del navegador con el que cree tener el servidor, y detrás de Docker (puerto publicado distinto del 4321) no coinciden. Se resuelve con `security: { checkOrigin: false }` en `astro.config.mjs` (ya puesto) y reconstruyendo.
- **Las imágenes no cargan**: los Pokémon de ejemplo usan imágenes de `raw.githubusercontent.com`; hace falta conexión.
