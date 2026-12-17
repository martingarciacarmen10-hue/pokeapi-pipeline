// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// SSR: las páginas se generan en el servidor de Node en cada petición
// y es ese servidor (no el navegador) quien llama al back de Spring.
export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  server: { port: 4321, host: true },
  // Astro rechaza los formularios POST si el origen que manda el navegador (http://IP:PUERTO)
  // no coincide con el que el servidor cree tener. Dentro de Docker, con el puerto publicado
  // distinto del interno (p. ej. 83:4321), no coincide. Para esta demo lo desactivamos.
  security: { checkOrigin: false },
});
