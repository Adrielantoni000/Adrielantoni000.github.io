# adrielantoni000.github.io

[![Maintenance](https://github.com/Adrielantoni000/Adrielantoni000.github.io/actions/workflows/maintenance.yml/badge.svg)](https://github.com/Adrielantoni000/Adrielantoni000.github.io/actions/workflows/maintenance.yml)

Personal developer portfolio — plain HTML, CSS and JavaScript, no frameworks.

**Live:** https://adrielantoni000.github.io

## Structure

| File | Purpose |
|---|---|
| `index.html` | Page content and sections |
| `styles.css` | Same look as the BlickByBlicks app: tokens (`:root`) with the espresso, cognac and emerald palette, glass panels, chips and the ticket screen, dark/light themes |
| `script.js` | Theme toggle, current section in the header bar, resume ticket |
| `favicon.svg` | Tab icon |
| `resume/` | Resume in English and Spanish: PDF without phone number, and the preview image of each |
| `.github/workflows/maintenance.yml` | Automated checks on every push + weekly link check |
| `.github/scripts/privacy-scan.sh` | Blocks private data and secrets from being committed |

## Maintenance

Every push runs: HTML validation · JS syntax check · privacy & secrets scan · link check.
Every Monday the link check runs again and opens an issue if something broke.

## License

Code under MIT; personal content all rights reserved — see [LICENSE](LICENSE).
