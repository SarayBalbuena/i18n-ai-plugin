---
name: i18n-sync
description: Sincroniza y traduce automáticamente con IA las claves nuevas o modificadas desde el idioma base hacia el resto de archivos JSON de traducción del proyecto.
argument-hint: "[idioma-base opcional, por defecto es.json]"
---

Sincroniza las traducciones del repositorio actual:

1. **Detección automática de estructura**:
   - Localiza la carpeta de traducciones del proyecto (`messages/`, `locales/`, `public/locales/`, `src/messages/` o `src/i18n/`).
   - Identifica el archivo base (`$ARGUMENTS` si se indica, o `es.json` / `en.json` según el que tenga más claves o esté configurado en el `CLAUDE.md` del proyecto).
2. **Traducción diferencial**:
   - Compara recursivamente todas las claves del archivo base contra cada archivo de idioma destino (ej. `en.json`, `fr.json`, `ca.json`).
   - Traduce **únicamente** las claves faltantes o cuyo texto origen haya cambiado.
   - Elimina claves huérfanas que ya no existan en el archivo base.
3. **Reglas de calidad para UI**:
   - Traduce con naturalidad adaptada a interfaces de software (botones, mensajes de error, etiquetas), evitando traducciones robóticas literales.
   - Conserva intactas las variables interpoladas (`{var}`, `{{var}}`, `%s`), etiquetas HTML y pluralizaciones ICU.
4. **Integridad**: Asegura que todos los archivos JSON queden formateados limpiamente y con exactamente el mismo árbol de claves.
5. **Verificación**: Al terminar, ejecuta `node ${CLAUDE_PLUGIN_ROOT}/scripts/verify-i18n-sync.js` y confirma que sale sin errores.
