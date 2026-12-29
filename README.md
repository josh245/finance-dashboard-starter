# Personal finance dashboard starter

Design your own private dashboard for investments, credit cards and savings. The [offline customizer](customize.html) turns your choices into a build prompt for an AI coding assistant. You can change the branding, colours and features without editing code.

## Dashboard preview

**Northline** is an example build using the **Satin v2** design. All balances, holdings and transactions are fictional. Select a screenshot to view it at full size.

[![Overview with portfolio performance, allocation by account, daily spending, savings goals and top holdings](overview.jpg)](overview.jpg)

The allocation dial shows how your portfolio is split across accounts. Hover over a segment or focus its row to [see the account’s share](ring.jpg). The same colours follow each account into the net worth breakdown.

[![Net worth with a proportional strip and a balance and percentage for each account](accounts.jpg)](accounts.jpg)

| Investing | Cards |
| :--- | :--- |
| [![Portfolio performance, holdings and sector exposure](investing.jpg)](investing.jpg) | [![Daily purchases, refunds and spending mix across five cards](cards.jpg)](cards.jpg) |
| Compare the change in portfolio value with investment returns after removing deposits and withdrawals. | Filter by card and month, switch between daily and cumulative spending, or select a day to see the transactions. |

### Monthly budget

The gauge measures spending after refunds against the combined budget. The example has used 91.3% of its $2,600 budget. The forecast estimates where the month will end.

[![Monthly spending with $226.52 remaining and a forecast of $61.11 under budget, alongside the category breakdown](budget.jpg)](budget.jpg)

<details>
<summary>Explore the spending heatmap</summary>

[![December heatmap with purchase totals, a striped refund day and inactive future dates](heatmap.jpg)](heatmap.jpg)

</details>

## Quick start

1. Select **Code → Download ZIP** on GitHub and extract the folder. Open [customize.html](customize.html) in your browser from the extracted folder. On GitHub, download the file first.
2. Change the name, initials, colours, regional settings and features. The preview uses fictional amounts. Changes stay in the tab until you download the settings.
3. Select **Copy build prompt**. Paste the result into an AI coding assistant in a new, empty project. The copied text includes the settings. If your browser blocks clipboard access, use **View full prompt** and copy the text manually.
4. Ask for a local preview. Review the tests, calculations and owner-only access controls before adding real data.

The customizer works offline with no installation. Try **Fictional amounts** to see how the dial, budget and savings change, or select **Replay motion** to preview the chart animations. The repository contains the design brief, settings, screenshots and customizer. Your coding assistant builds the working app in a separate project.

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
| `demo` | Use fictional major currency units. The default profile has 808,000 invested and spends about 2,500 per full month on cards against a 2,600 budget. Set `monthlyCardBudget` to 0 to remove the gauge. Older settings files without a budget still load. |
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
