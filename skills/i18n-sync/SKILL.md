---
name: i18n-sync
description: Automatically syncs and AI-translates new or changed keys from the base language file into all other JSON translation files in the project.
argument-hint: "[optional base language file, defaults to en.json]"
---

Sync the translations of the current repository:

1. **Automatic structure detection**:
   - Locate the project's translations folder (`messages/`, `locales/`, `public/locales/`, `src/messages/` or `src/i18n/`).
   - Identify the base file (`$ARGUMENTS` if given, otherwise `en.json` if it exists, or the file with the most keys, unless the project's `CLAUDE.md` configures another base).
2. **Differential translation**:
   - Recursively compare all keys of the base file against every target language file (e.g. `en.json`, `fr.json`, `ca.json`).
   - Translate **only** missing keys or keys whose source text has changed.
   - Remove orphan keys that no longer exist in the base file.
3. **UI quality rules**:
   - Translate naturally for software interfaces (buttons, error messages, labels), avoiding robotic literal translations.
   - Keep interpolated variables (`{var}`, `{{var}}`, `%s`), HTML tags and ICU plurals intact.
4. **Integrity**: Make sure all JSON files are cleanly formatted and have exactly the same key tree.
5. **Verification**: When done, run `node "${CLAUDE_PLUGIN_ROOT}/scripts/verify-i18n-sync.js"` and confirm it exits without errors.
