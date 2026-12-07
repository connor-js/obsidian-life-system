# Life System: an Obsidian vault template

A planning and review system for Obsidian. One **Dashboard** shows your current daily plan, weekly plan, weekly review,
quarterly plan and quarterly review as live, editable embeds. One-click buttons create the next note with the
right name and template.

*Built October–November 2026; generalized into a public template December 2026.*

**Requirements:** Obsidian 1.5+ (desktop or mobile) with Dataview, Templater, QuickAdd, BRAT and Sync Embeds (setup below).

```
Overview of Life ─► Horizon Goals ─► Year Goals ─► Quarterly Plan ─► Weekly Plan ─► Daily Plan
  (why)              (years)         (12 mo)       (90 days)        (tasks)        (today)
        ▲                                               │                │
        └──────── Quarterly Review ◄──── Weekly Review ◄─┴────────────────┘
```

## Folder layout
| Folder | Contents |
|---|---|
| `Dashboard.md` | Home page: create buttons and the latest note of each type |
| `01 Foundations/` | The Overview of Life (values), The Nitty Gritty of Life (operating rules), Horizon Goals, Year Goals |
| `02 Plans/` | `Daily/2026-12-06`, `Weekly/2026-W49`, `Quarterly/2026-Q4` |
| `03 Reviews/` | `Weekly/2026-W49-Review`, `Quarterly/2026-Q4-Review`, `Meta/2026-12-Meta` |
| `04 Notes/` | Everything else (default location for new notes) |
| `99 System/` | Templates, scripts and [[Settings Notes]] |

## Setup (about 5 minutes)
1. Clone or download this folder and open it in Obsidian as a vault (*Open folder as vault*).
2. When asked, choose **Trust author and enable plugins**.
3. Settings → Community plugins → **Browse**, then install: **Dataview**, **Templater**, **QuickAdd**, **BRAT**.
   Their settings are already in the vault and are kept when you install.
4. BRAT → **Add beta plugin** → `uthvah/sync-embeds` (version **2.0.3**), and enable it.
5. Settings → Appearance → CSS snippets → enable **snippet**.
6. Restart Obsidian, open `Dashboard.md`, and press **Create Daily Plan**.

## Make it yours
- Fill in `01 Foundations/`. The weekly and quarterly review checklists are meant to mirror *The Overview of Life*.
- Edit the per-weekday task lists in `99 System/Templates/Days/`.
- Change the bedtime and wind-down times in those same files.
- Day rollover (4 am), note naming and "which note to create next" rules are at the top of `99 System/Scripts/create-note.js`.

See **[[Settings Notes]]** (`99 System/Settings Notes.md`) for every non-default setting and why it's there.

## How "Create …" decides what to make
| Button | Creates |
|---|---|
| Daily Plan | Before noon: today's note if it's missing. Otherwise tomorrow's (until 4 am counts as the previous day). |
| Weekly Plan | Mon–Wed: this week's plan if it's missing. Otherwise next week's. |
| Weekly Review | Mon/Tue: last week. Wed–Sun: this week. |
| Quarterly Plan | First month of a quarter: this quarter if it's missing. Otherwise next quarter. |
| Quarterly Review | First two weeks of a quarter: the quarter that just ended. Otherwise the current one. |
| Meta Review | From the 20th: plans next month. Before that: plans this month. Each one reviews the month before it. |

If the note already exists, the button just scrolls the Dashboard to it.

## License
MIT. Use it, fork it, adapt it.
