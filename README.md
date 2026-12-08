# Hotel Reconquista

Propuesta de sitio estático para el Hotel Reconquista de Alcoy. El texto y las fotografías salen de [hotelreconquista.es](https://hotelreconquista.es/). La reserva sigue en el motor actual del hotel.

## Idiomas

Ahora mismo solo está el español (`src/i18n/es`). Para añadir valenciano: crear `src/i18n/va.ts` con la misma forma que el diccionario, registrarlo y sumar `va` a `i18n.locales` en `astro.config.mjs`.

## Comandos

```bash
npm install
npm test
npm run build
npm run test:e2e
npm run dev
```

La publicación es GitHub Pages, en `/web-hotel-reconquista/`.
