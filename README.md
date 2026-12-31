# FlexiKline.github.io

Source of the [FlexiKline website](https://flexikline.github.io). FlexiKline is a Flutter K-line chart framework; the main repository is [FlexiKline/FlexiKline](https://github.com/FlexiKline/FlexiKline).

| Path | Purpose |
|---|---|
| `site/` | Website source (Docusaurus). See `site/package.json` for scripts. |
| `mobile/` | External storage for the demo APK. |
| `media/` | External storage for images used by the package READMEs. |

The site is built and published by GitHub Actions (`.github/workflows/`). Maintenance conventions are in [AGENTS.md](AGENTS.md).

## Local development

```sh
cd site
npm ci
npm run start
```

Node 20 or newer is required.
