# Bitácora de cambios

Registro versionado de entregas: archivos modificados, qué se hizo, qué se probó y qué QA interno queda pendiente. Las horas están en hora de Venezuela (VET, UTC-4).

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
