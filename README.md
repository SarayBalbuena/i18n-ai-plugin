# i18n-ai-plugin

Plugin de Claude Code para sincronizar traducciones multidioma con IA.

- **Skill `/i18n-ai:i18n-sync [idioma-base]`**: traduce solo el diferencial de claves desde el idioma base al resto de JSON.
- **Hook PreToolUse**: antes de `git commit` verifica que todos los JSON de traducción tengan las mismas claves (bloquea el commit si no).

Detecta `messages/`, `locales/`, `public/locales/`, `src/messages/`, `src/locales/` o `src/i18n/`. Requiere Node.js.

## Instalación

```
/plugin marketplace add SarayBalbuena/i18n-ai-plugin
/plugin install i18n-ai@i18n-ai-marketplace
```

o en local: `claude --plugin-dir /ruta/a/i18n-ai-plugin`
