# i18n-ai-plugin

A Claude Code plugin that keeps your multi-language translation files in sync using AI.

- **Skill `/i18n-ai:i18n-sync [base-language]`**: translates only the differing keys from the base language into the other JSON translation files.
- **PreToolUse hook**: before `git commit`, checks that every translation JSON file has the same keys, and blocks the commit if not.

It detects `messages/`, `locales/`, `public/locales/`, `src/messages/`, `src/locales/` or `src/i18n/`. Requires Node.js.

## Installation

```
/plugin marketplace add SarayBalbuena/i18n-ai-plugin
/plugin install i18n-ai@i18n-ai-marketplace
```

Or locally: `claude --plugin-dir /path/to/i18n-ai-plugin`

## License

MIT
