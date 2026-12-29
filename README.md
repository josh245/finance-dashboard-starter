# Personal finance dashboard starter

Build your own private finance dashboard with an AI coding assistant. Pick a name, choose colours and decide which features to include. The starter gives the assistant a design brief, calculation rules, privacy requirements and tests to run.

## Dashboard preview

These screenshots show an example build named **Northline**. All balances, holdings and transactions are fictional. Select any screenshot to see it at full size.

[![Overview with portfolio performance, an allocation ring, daily spending, savings goals and top holdings](overview.jpg)](overview.jpg)

| Investing | Cards |
| :--- | :--- |
| [![Portfolio performance and interactive allocation charts](investing.jpg)](investing.jpg) | [![Card filters, spending breakdown and month-end forecast](cards.jpg)](cards.jpg) |
| Switch between portfolio value and returns that exclude deposits and withdrawals. | Filter by card, compare months, explore the spending heatmap and track subscriptions. |

[![Spending heatmap with daily totals for a fictional account](heatmap.jpg)](heatmap.jpg)

The starter includes a build prompt and an offline customizer. The example uses a solid header, lightly tinted panels and interactive charts. Switch between value and returns, explore an allocation slice, or filter a heatmap by card in the generated dashboard.

## Quick start

1. Download and extract the repository ZIP. Open [customize.html](customize.html) in your browser from the extracted folder. On GitHub, download the file first.
2. Change the name, initials, colours, regional settings and features. The preview uses fictional amounts. Changes stay in the tab until you download the settings.
3. Select **Copy build prompt**. Paste the result into an AI coding assistant in a new, empty project. The copied text includes the settings. If your browser blocks clipboard access, use **View full prompt** and copy the text manually.
4. Ask for a local preview. Review the tests, calculations and owner-only access controls before adding real data.

The customizer runs offline with no installation. The coding assistant generates the app. The HTML preview uses an illustrative chart and does not connect to banks.

## Prefer editing a file?

Edit [dashboard.config.json](dashboard.config.json) in a text editor. Keep the JSON valid. Attach it and [BUILD_PROMPT.md](BUILD_PROMPT.md) to a new coding project and send this instruction.

> Read BUILD_PROMPT.md and dashboard.config.json. Build my private dashboard in this new project using the supplied settings. Run the checks, show a local demo with fictional data and wait for my approval before publishing or connecting anything.

You can also open **Load settings** in the customizer to preview your edited JSON. **Download settings** saves a copy for your project. It does not overwrite the original file automatically.

| Setting | What to change |
| --- | --- |
| `name`, `monogram` | Use your own display name and one to four initials. |
| `theme` | Set six-digit hex colours for the page, panel, accent, text, muted labels, gains, losses and charts. Set `glass` to `subtle` or `off`. Set `motion` to `false` for static charts. The preview respects system settings for reduced motion. |
| `currency`, `locale`, `timeZone` | For example, use `GBP`, `en-GB` and `Europe/London`. Demo amounts are interpreted in the chosen currency. There is no automatic conversion. |
| `features` | Switch individual features on or off with `true` or `false`. Turning off Cards also disables its related reports. |
| `cardIssuers`, `categories` | Replace the example issuer and category names. These labels do not establish connections. |
| `demo` | Use fictional major currency units. The default profile has 808,000 invested and spends about 2,500 per full month on cards. |
| `integrations` | Both default to `off`. Optional values are `snaptrade` for investments and `plaid` for cards. These request adapter code only. |

## Privacy and connected accounts

Keep this repository shareable by using fictional examples only. Never put credentials, statements, personal balances, real account identifiers or private URLs in the prompt or settings. Keep the generated app in a separate private project. Use its server-side secret manager for any credentials.

The default build supports manual entries and imports. Provider access, coverage and fees vary. Review permissions and costs before activating any service. Check that signed-out visitors and other signed-in users cannot read or change private records. Hiding balances is a display preference.

## Maintaining your own copy

The HTML file includes an offline snapshot of the prompt and default JSON. If you change either source file, refresh the snapshot with Node.js 20 or later from the repository root. No packages are needed.

```sh
node tools/sync.mjs
node tools/sync.mjs --check
```

To create a plain-text prompt directly from the two source files, run the following command.

```sh
node tools/sync.mjs --prompt > build-request.txt
```

The generated text can be pasted into a coding assistant or attached as a file. Review it before sharing. The included ignore rules are a convenience. Always inspect staged files before committing.
