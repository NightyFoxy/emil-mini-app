# Integrating Emil

## Data boundary

The normal browser stores a shell snapshot in emil-mini-app-state. If Telegram WebApp CloudStorage is present at startup, the shell uses that adapter instead. Planner records remain in browser storage under emil-planner-state:demo-user. This is a single-user prototype. Do not share a browser profile between accounts. Reset clears the active planner and replaces the active shell with an empty snapshot. It is not a secure purge of previous cloud chunks or inactive storage providers.

## Telegram

Host the build on HTTPS. To use Telegram features, load the official Telegram WebApp bridge before src/main.tsx in the hosted HTML and configure the bot menu to open the deployed URL. The base HTML deliberately works without external scripts. Development uses a mock when the bridge is absent. Browser mode works without Telegram. The sample day bypasses both persistent storage adapters.

For multi-user use, verify Telegram initData on your server before assigning a user identity. Never trust a client-supplied userId. Replace the local repository via setPlannerRepository before rendering and implement every method in src/lib/planner/repository.ts, including user-scoped reset. Bind reads and writes to the authenticated session. See [the original sync design](planner-sync-contract.md) for background.

## Assistant integration

Use buildBrief on validated records. Its output is serializable and formatBrief produces Russian text. A server integration should treat every title as untrusted data and keep instructions separate from entries. Ask for consent before transmitting a preview, keep credentials server-side and require confirmation before applying any proposed schedule changes.
