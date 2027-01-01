# Emil · Telegram Mini App starter

A Russian-language daily planner that turns a selected day into a prompt for an assistant. Run it in a browser, embed it in Telegram or reuse the TypeScript prompt builder on a server. No model key is required. The user reviews the prompt and pastes it into a chat of their choice.

[Try the demo](https://nightyfoxy.github.io/emil-mini-app/?demo=1) · [Русский гид](docs/ru.md) · [Integration notes](docs/integration.md) · [Contributing](CONTRIBUTING.md)

## Try it locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open [the sample day](http://localhost:5173/?demo=1) on the default port. Select **План дня с ИИ** to preview a prompt. Toggle **Включить названия задач и встреч** to include titles. The demo uses an in-memory planner and resets on reload. Open [the regular app](http://localhost:5173/) to complete the five setup choices and save your own plan.

## Use the prompt builder

```ts
import { buildBrief, formatBrief } from './src/lib/profile/brief';

const brief = buildBrief(
  '2027-01-01',
  { priority: 'tasks', chaosSource: 'hard_to_start' },
  { tone: 'business' },
  [],
);
console.log(formatBrief(brief));
```

The versioned object contains a date, instructions and ordered entries. The default output shares scheduling times, entry types and derived preferences. Names, notes, payments, workouts and identifiers are omitted. Titles require explicit opt-in. The app does not call an AI service, operate a bot or deliver scheduled notifications.

## Verify and deploy

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

For GitHub Pages, select GitHub Actions under Settings → Pages. The existing deploy workflow builds the project under the repository path on main. Append `?demo=1` to the deployment URL for a sample day or `?date=2027-01-01` to open a date.

See [integration notes](docs/integration.md) before deploying for multiple users.

## License

[MIT](LICENSE) © 2027 NightyFoxy. Third-party dependencies retain their respective licenses.
