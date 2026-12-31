# Simulador de conducción Madrid

Simulador 3D de conducción por Madrid para el navegador (ordenador y móvil). Proyecto personal, sin fin comercial.
No es un producto de la DGT ni del Ayuntamiento, y no sirve para orientarse.

## Probarlo en tu ordenador
```
npm install
npm run dev      # http://localhost:3000
```

## Cambiar algo
El código está en `fuente/`. Después de editar: `python3 construye.py`, que lo junta en `public/index.html`.

## Subirlo a Vercel
Importa este repositorio en Vercel y pulsa Deploy, sin tocar nada. `public/` es la web y `api/ws.js` es el servidor de las salas.

## Cómo va el juego con amigos
Los navegadores se encuentran a través de `api/ws.js` y luego se hablan directamente (WebRTC). Si una red no lo permite, los mensajes pasan por el servidor. No se guarda nada.

## Créditos
Están todos en la portada, en «Créditos»: OpenStreetMap (ODbL), Dirección General del Catastro, PNOA © Instituto Geográfico Nacional (CC BY 4.0), Ayuntamiento de Madrid y otros. No los quites.
