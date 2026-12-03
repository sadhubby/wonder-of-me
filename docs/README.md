# Wonder of Me

Wonder of Me is a personal dashboard: one page that shows what I've been up to. It covers the gym sessions I've logged, the pages I've read, what I've eaten today, the books on my shelf and the Magic: The Gathering Commander decks I play.

I wanted one place to see my habits at a glance without opening four apps. Logging has to be quick, or I won't do it. So I log everything by texting a Telegram bot from my phone:

```text
/gym push 45 | bench press 4x8
/read Dune 32 45
/eat 620 45 60 20 chicken bowl
```

The bot saves each entry to the database, and the dashboard shows it on the next page load. Anyone with the link can view the page, but there's nothing to click that changes anything. The only way to add or edit data is through the bot, and the bot only listens to my chat.

## What's on the page

- **Gym and reading heatmaps.** A GitHub-style calendar for each, so streaks and gaps are easy to spot, plus a few totals.
- **Today's food.** Calories against a daily target, with protein, carbs and fat.
- **Library.** The books I'm reading, have finished or have paused, with progress for each.
- **Commander decks.** Each commander's art, color identity and a link to the decklist.
- **Links.** My portfolio and my digital garden.
- **Now playing.** A placeholder for Spotify. It isn't connected yet.

The look is frosted glass over a dark rose and amber background, laid out as a bento grid of mismatched tiles.

## How it's built

Next.js reads from a Turso (SQLite) database every time the page loads, so the numbers are always current. A single route receives Telegram's webhook, checks the secret and the chat ID, and writes the entry. The [architecture doc](./architecture.md) has the full picture.

## The rest of the docs

| Doc | Read it when you want to… |
| --- | --- |
| [Architecture](./architecture.md) | understand how the pieces fit and where the security boundaries are |
| [Database](./database.md) | see the tables, how the heatmaps are calculated, or change the seed data |
| [Telegram bot](./telegram.md) | set up the bot or look up every command (`/status`, `/book`, `/finish` and `/undo` too) |
| [UI design](./ui-design.md) | work with the colors, the type or the card layout |
| [Deployment](./deployment.md) | put it on Vercel with Turso and register the webhook |
| [Roadmap](./roadmap.md) | see what's done and what's next |
| [Handoff plan](./handoff-plan.md) | pick the work back up after a break |
| [App logic plan](./app-logic-plan.md) | dig into how retries, undo and the Library were implemented |

## Ground rules

1. **The website only displays data.** Nothing on the page writes to the database.
2. **Telegram is the only way in.** Every write goes through one authenticated route.
3. **Data is always current.** The page reads the database on each request rather than serving a cached build.
4. **Placeholders are honest.** The sample books, decks and logs come from `src/db/seed.ts`, and Spotify stays an empty card until it's actually connected.
