# Broadcast Schedule Planner (Bryntum)

React 19 prototype using **Bryntum Scheduler Pro** (trial).

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Stack

- React 19 + TypeScript + Vite
- Bryntum Scheduler Pro (trial via npm alias)
- Sample JSON data in `public/data/schedule.json`

## Data model

| Store | Description |
|-------|-------------|
| `resources` | Day rows (Monday, Tuesday) |
| `events` | Show blocks with episode numbers, colors, status |
| `assignments` | Links events to day resources |
| `timeRanges` | Header banners (e.g. America's 250th Week) |

## Trial → licensed upgrade

Change `package.json`:

```json
"@bryntum/schedulerpro": "npm:@bryntum/schedulerpro@latest"
```

No import changes required.

## Notes

- Bryntum trial shows a watermark and has limited functionality.
- Episode chips are rendered via a custom `BroadcastEvent` model and `eventRenderer`.
- Day Part selector updates `workingTime` (8:00–12:00 or 12:00–17:00).
