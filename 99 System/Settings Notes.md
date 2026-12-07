# Settings Notes

This vault depends on settings that differ from Obsidian's defaults. This note lists each one and why it matters.
The settings are already in `.obsidian/`, but some can get reset (for example by a sync service or by reinstalling a plugin). If something stops working, check this list first.

## Core settings (`.obsidian/app.json`)
| Setting | Value | Why |
|---|---|---|
| Default location for new notes | `04 Notes` folder | Loose notes land in one place instead of the vault root |
| Confirm file deletion | off | Faster cleanup |
| Automatically update internal links | on | Renaming a note doesn't break `[[links]]` |

## Core plugins (`.obsidian/core-plugins.json`)
Turned **off** on purpose:
- **Daily notes** and **Templates**: replaced by Templater + QuickAdd + `create-note.js`. With the core Daily notes plugin also on, you get two competing "today" notes.
- Graph, Canvas, Bookmarks, Command palette, Slash commands: not used by the system (turn them back on if you like).
- **Sync** (Obsidian Sync): off in this template. If you keep the vault in iCloud/Dropbox, don't also turn on Obsidian Sync for it. Two sync services on one folder create conflict copies of your notes.

Turned **on** and relied on: Backlinks, Outgoing links, Outline, Page preview, Properties, Word count, File recovery.

## Appearance (`.obsidian/appearance.json`)
- CSS snippet **`snippet`** must be enabled (Settings → Appearance → CSS snippets). It styles the Dashboard buttons and the borderless embedded notes (`.clean-sync-embed`, `.goal-button`, the "quiet" box).

## Community plugins
| Plugin | Settings that matter |
|---|---|
| **Dataview** | **Enable JavaScript queries: ON** (the Dashboard uses `dataviewjs`). **Allow HTML: ON**. **Automatic view refreshing: OFF**. Leave it off: `latest-note.js` does its own refresh, and Dataview's 2.5 s refresh would wipe the embed you're typing in. |
| **Templater** | Template folder location: `99 System/Templates` |
| **QuickAdd** | Six macros ("Create Daily Plan", …, "Create Meta Review"), each running `99 System/Scripts/create-note.js` with a `Note` setting. The Dashboard buttons call them by name. If you rename a macro, update `Dashboard.md`. Online features are disabled. |
| **BRAT** | Installs **Sync Embeds** (`uthvah/sync-embeds`), which isn't in the community store. Pinned to **2.0.3**: the scripts read Sync Embeds' internal class names (`.sync-embed`, `.sync-container`, `.sync-embed-header`), so an update could break the Dashboard. Test before unpinning. |
| **Sync Embeds** | Collapse properties by default: on. Command interception: on. |

## Date rules (in `create-note.js`)
- Until **4 am** counts as the previous day (`DAY_ROLLOVER_HOUR`).
- Weeks are ISO weeks (`2026-W41`). A week belongs to the quarter its Thursday falls in.
- File names are the source of truth. Templates read their dates back from the file name, so don't rename plan or review notes into another format.
- The Dashboard only picks up notes whose names match the patterns in `Dashboard.md`. Stray files like `Untitled` are ignored.
