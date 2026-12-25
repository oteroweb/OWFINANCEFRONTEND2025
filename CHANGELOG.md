# Bitácora de cambios

Registro versionado de entregas: archivos modificados, qué se hizo, qué se probó y qué QA interno queda pendiente. Las horas están en hora de Venezuela (VET, UTC-4).

## 2026-12-24 21:11 VET — PR 6 `cursor/public-routes-apk-release-6341` (rutas públicas en inglés y firma release Android)

- **Rama:** `cursor/public-routes-apk-release-6341`
- **Commit base:** `8dffcc5` (`origin/main`)
- **Commit del PR antes de esta bitácora:** `6cb0a99`
- **PR:** https://github.com/oteroweb/OWFINANCEFRONTEND2025/pull/6
- **Destino:** la bitácora se añade en la rama del PR para que el merge a `main` la incluya. Esta entrada no despliega por sí sola.

### Archivos modificados (`git diff --name-status 8dffcc5 6cb0a99`)

| Estado | Archivo |
|---|---|
| M | `.gitignore` |
| M | `capacitor.config.js` |
| A | `e2e/public-aliases.spec.ts` |
| M | `package.json` |
| A | `scripts/run-router-tests.mjs` |
| M | `src-capacitor/android/.gitignore` |
| M | `src-capacitor/android/app/.gitignore` |
| M | `src-capacitor/android/app/build.gradle` |
| A | `src-capacitor/android/keystore.properties.example` |
| M | `src/router/index.ts` |
| M | `src/router/public.routes.ts` |
| A | `src/router/publicAliases.ts` |
| M | `src/router/routes.ts` |
| A | `tests/router/publicAliases.test.ts` |
| A | `tests/router/publicRoutes.router.test.ts` |
| M | `tsconfig.json` |

Total: **16 archivos**. Esta bitácora agrega después `CHANGELOG.md`.

### Qué se hizo

- **Rutas públicas en inglés:** `/pricing`, `/privacy` y `/terms` redirigen a `/planes`, `/privacidad` y `/terminos`. `/app` y `/app/` entran a la SPA, y los mismos alias bajo `/app/...` también se resuelven, para que no caigan en la pantalla 404 de Vue Router. Se conservan las rutas canónicas en español.
- **Firma release de Android:** `signingConfigs.release` lee el keystore solo desde variables de entorno o `keystore.properties` (ignorado por git). Las contraseñas de firma conservan espacios. El flavor `prod` muestra el nombre **OWFinance**. `applicationId` se mantiene en `com.owfinance.app`. No se versionó ningún keystore ni contraseña.
- **Pruebas de router:** `npm test` ejecuta las pruebas de aliases públicos.

### Qué se probó

| Prueba | Dónde | Resultado |
|---|---|---|
| Lint | GitHub Actions, CI Frontend, job Lint + Typecheck, run 51696542529, sobre `6cb0a99` | success |
| Typecheck (`npx vue-tsc --noEmit`) | El mismo job | success |
| Contrato de diseño | GitHub Actions, design-contract, run 51696542467, sobre `6cb0a99` | success |
| Aliases del router | Local en la Mac, `npm test`, sobre `6cb0a99` | 11 pruebas pasadas, 0 fallidas |
| Sentry Replay | Local en la Mac, `npm run test:sentry-replay`, sobre `6cb0a99` | 1 prueba pasada, 0 fallidas |

El e2e de Playwright `e2e/public-aliases.spec.ts` no se ejecutó en esta bitácora. La comprobación en vivo de `/pricing`, `/privacy`, `/terms` y `/app` queda para después del deploy.

### QA interno pendiente

- Fusionar el PR 6 solo después de que el CI de esta bitácora pase.
- Verificar el deploy de producción y las rutas públicas en vivo.
- El APK release firmado depende del PR 11 del repo central y de las credenciales de firma, que no forman parte de este commit.

## 2026-12-24 15:58 VET — Rama `codex/owf-integracion-dec24` (entrega para QA interno)

- **Rama:** `codex/owf-integracion-dec24`
- **Commit base:** `544714e` (origin/main)
- **Commit de la entrega:** `f163613` (la bitácora se añade en un commit posterior sobre esta misma rama)
- **Destino:** rama de QA en el remoto; no es producción.

### Archivos modificados (`git diff --name-status 544714e f163613`)

| Estado | Archivo |
|---|---|
| M | `package.json` |
| A | `scripts/verify-owf-423-ocr.mjs` |
| M | `src/boot/sentry.ts` |
| M | `src/components/SmartTransactionModal.vue` |
| M | `src/components/liquid/LiteHeaderDesktop.vue` |
| M | `src/css/marketing.scss` |
| M | `src/pages/user/expense-analysis/index.vue` |
| M | `src/pages/user/jars/index.vue` |
| M | `src/pages/user/transactions/index.vue` |
| A | `test/marketing-mobile-overflow.test.mjs` |
| A | `tests/sentry-replay.test.cjs` |

Total: **11 archivos**.

### Qué se hizo

- **Responsive móvil en autenticación y app:** se corrigieron restricciones de ancho mínimo, distribución de columnas, ajuste de títulos y ocultamiento de la marca en pantallas estrechas. En la app autenticada se ajustó la barra superior para permitir reducción de contenido y elipsis del saludo; también se corrigieron desbordamientos en Cántaros, Análisis de gastos y Transacciones, incluyendo métricas móviles, tablas con desplazamiento horizontal y rejillas flexibles.
- **OCR de fotografías (OWF-423):** la foto continúa enviando el nombre del archivo como instrucción, pero ya no ejecuta guardado directo; el resultado queda para revisión editable. El guardado directo de los flujos de voz y texto se conserva. Se añadió un script de verificación.
- **Sentry Replay (OWF-424):** Replay queda configurado para enmascarar todo el texto y bloquear todos los medios. Se añadió una prueba automatizada y el comando `test:sentry-replay`.
- **Pruebas de overflow móvil:** se añadió una suite que verifica las correcciones de autenticación, barra superior, Cántaros, Análisis de gastos y Transacciones.

### Qué se probó

| Prueba | Comando | Resultado |
|---|---|---|
| Sentry Replay | `npm run test:sentry-replay` | Código 0; 1 prueba pasada, 0 fallidas. Confirmó que Replay enmascara texto y bloquea medios. |
| Overflow móvil | `node --test test/marketing-mobile-overflow.test.mjs` | Código 0; 4 pruebas pasadas, 0 fallidas. |
| Verificación OCR | `node scripts/verify-owf-423-ocr.mjs` | Código 0; pasaron las 4 comprobaciones: nombre de archivo en OCR, sin guardado directo en OCR y guardado directo conservado para voz y texto. |
| Lint | `npm run lint` | Código 0; sin errores reportados. El log mostró advertencias de configuración de npm. |
| TypeScript | `npx vue-tsc --noEmit` | Código 0; no imprimió errores. |
| Build | `npm run build` | Código 0; `Build succeeded`. El log mostró advertencias de Sass, esbuild y datos de compatibilidad del navegador. |

### QA interno pendiente

- Hacer revisión visual manual en móvil de la barra superior, Cántaros, Análisis de gastos, Transacciones y las pantallas de recuperar/restablecer contraseña.
- Probar OCR con una foto real en QA y verificar que siempre pase por revisión editable.
- Confirmar en QA que Sentry Replay enmascara el texto y bloquea los medios.
- No se ejecutó el e2e de Playwright que hace login en producción.
- Decidir el merge; no se hizo merge.
