# Ejecuta la build de Astro (carpeta dist/) con Node.
# El servidor de Astro necesita sus dependencias de producción, por eso se instalan aquí
# (no se sube node_modules: se instala dentro de la imagen, ya para Linux).
FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4321

COPY package.json package-lock.json ./
# Memoria de Node acotada y pocas conexiones a la vez: la máquina tiene poca RAM
RUN NODE_OPTIONS=--max-old-space-size=384 npm ci --omit=dev --no-audit --no-fund --maxsockets=3 --loglevel=http

COPY dist ./dist

USER node
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]
