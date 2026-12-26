# Scorpion81

Official developer website for **Scorpion81** apps — built as a fast, zero-build static site ready for **GitHub Pages**.

## Pages

- `/` — Home (brand name, emblem, intro, app list)
- `/support/` — General support & contact info
- `/terms/` — General Terms of Use
- `/checklist/` — Checklist app introduction
- `/checklist/privacy/` — Privacy Policy for Checklist
- `/delete-account/` — Account & data deletion instructions and email request form
- `/admin/` — Configuration Studio (edit brand info, email, overrides, apps list, preview live in browser, and export `config.js`)

## Automatic Language Detection (EN / VI)

Language is selected automatically in this order:

1. Query string override (`?lang=vi` or `?lang=en`)
2. Saved user preference (`localStorage`)
3. Browser language (`navigator.languages` / `navigator.language`)
4. Timezone fallback (`Asia/Ho_Chi_Minh` / `Asia/Saigon` → `vi`)
5. Default fallback: `en`

Users can also switch between **EN** and **VI** anytime using the toggle in the header.

## Configuration

Edit [`assets/js/config.js`](assets/js/config.js) to update:

- `supportEmail` (currently a placeholder: `support@scorpion81.com`)
- `lastUpdated`
- `apps[].appStoreUrl` and `apps[].playStoreUrl`

## Deploy on GitHub Pages

1. Push this repository to `https://github.com/quynh-hai/scorpion81`.
2. In GitHub → **Settings** → **Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)`
3. Your site will be live at `https://quynh-hai.github.io/scorpion81/` (or your custom domain if configured).
