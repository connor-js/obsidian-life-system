/*
 * Life System: Dashboard embed (Dataview view)
 * Usage: await dv.view("99 System/Scripts/latest-note", { folder, title, pattern, empty, level })
 * `level` is the heading level for the title (default 2).
 * `section` shows only that heading's section of the note (avoid inside notes that get
 * embedded elsewhere: Sync Embeds scrolls the page to a section when it loads),
 * and `noteTitle: false` hides the embedded note's own title. `title` can be left out.
 * `style` adds an extra styling class, e.g. "quiet" for a thin dashed grey box (see snippet.css).
 *
 * Shows the newest note in `folder` as a live, editable Sync Embed.
 * Only files whose name matches `pattern` count, so stray files
 * ("Untitled", "2026-10-05 1") can never hijack the "latest" slot.
 * Names are zero-padded (2026-W05, not 2026-W5), so sorting by name is sorting by date.
 *
 * Why this doesn't use Dataview's auto-refresh
 *   Dataview redraws every block ~2.5s after ANY file changes. Typing into an
 *   embed saves that file, so the block would wipe itself, destroying the
 *   editor you're typing in and jumping the page back to the top.
 *   Instead this block draws once, ignores Dataview's refreshes, and only
 *   redraws itself when the newest note in its folder actually changes
 *   (a note created, renamed or deleted there). Editing never triggers it.
 */

const { folder, title, pattern, empty, level = 2, style, section, noteTitle = true } = input;
const valid = new RegExp(pattern);
const app = dv.app;
const container = dv.container;

// Styling hook (see snippet.css)
container.parentElement.classList.add("clean-sync-embed");

// Dashboard "Create ..." buttons: run their QuickAdd choice directly, and keep the
// click away from the editor. Otherwise pressing the button focuses the Dashboard's
// editor, which scrolls the page to wherever its cursor last was (often inside a
// box further down), and opening the obsidian:// link goes out to the OS and back.
// Installed once for the whole app; anywhere else the links work as plain links.
const quickaddLink = (e) => e.target.closest && e.target.closest('a.goal-button[href^="obsidian://quickadd"]');
const swallow = (e) => {
    e.preventDefault();
    e.stopPropagation();
};
const handlers = {
    // Pressing: don't let the editor take focus or move its cursor
    mousedown: (e) => quickaddLink(e) && swallow(e),
    pointerdown: (e) => quickaddLink(e) && swallow(e),
    // Releasing: run the choice
    click: (e) => {
        const link = quickaddLink(e);
        const quickadd = app.plugins.plugins.quickadd;
        if (!link || !quickadd || !quickadd.api) return; // not ours: let it through
        const choice = new URL(link.href).searchParams.get("choice");
        if (!choice) return;
        swallow(e);
        quickadd.api.executeChoice(choice);
    },
};
for (const [type, handler] of Object.entries(window.lifeSystemButtonHandlers || {}))
    document.removeEventListener(type, handler, true);
window.lifeSystemButtonHandlers = handlers;
for (const [type, handler] of Object.entries(handlers)) document.addEventListener(type, handler, true);
if (style) container.parentElement.classList.add(`sync-embed-${style}`);

// Newest matching note, read straight from the vault (no index lag)
function latestPath() {
    const files = app.vault
        .getMarkdownFiles()
        .filter((f) => f.parent && f.parent.path === folder && valid.test(f.basename))
        .sort((a, b) => (a.basename < b.basename ? 1 : -1));
    return files.length ? files[0].path : null;
}

// Remembered box heights, shared across redraws. Live Preview rebuilds blocks
// that scroll far off-screen; without this they'd come back short and grow as
// their note loads, shifting everything below them (and any scroll in progress).
const heights = (window.lifeSystemBoxHeights = window.lifeSystemBoxHeights || {});
const key = `${folder}|${pattern}|${title || ""}`;
const loaded = () => !!container.querySelector(".sync-embed:not(.sync-embed-loading)");
const remember = () => {
    if (!container.style.minHeight && container.offsetHeight && loaded()) heights[key] = container.offsetHeight;
};

let shown;
let holdTimer;
function draw(path) {
    shown = path;
    // Lets the Dashboard's Create buttons tell which note this box is showing
    container.parentElement.dataset.note = path ? path.split("/").pop().replace(/\.md$/, "") : "";
    // Hold the box's current (or remembered) height until the new note has loaded,
    // so the page doesn't jump while it redraws
    const height = container.offsetHeight || heights[key];
    if (height) container.style.minHeight = `${height}px`;
    container.empty();
    if (path) {
        if (title) dv.header(level, title);
        const link = path.replace(/\.md$/, "") + (section ? `#${section}` : "");
        const options = noteTitle ? "" : "{title:false}";
        dv.paragraph("```sync\n![[" + link + options + "]]\n```");
    } else {
        dv.paragraph(`*${empty}*`);
    }
    // Release the hold once the note is in (boxes load as they come into view)
    clearInterval(holdTimer);
    const drawnAt = Date.now();
    holdTimer = setInterval(() => {
        if (!container.isConnected) return clearInterval(holdTimer);
        if ((path && !loaded()) || Date.now() - drawnAt < 300) return;
        clearInterval(holdTimer);
        setTimeout(() => {
            container.style.minHeight = "";
            remember();
        }, 250);
    }, 150);
}
dv.component.register(() => clearInterval(holdTimer));
const sizeWatcher = new ResizeObserver(remember);
sizeWatcher.observe(container);
dv.component.register(() => sizeWatcher.disconnect());

draw(latestPath());

// 1. Ignore Dataview's blanket refreshes for this block (redraws come from step 2)
try {
    dv.component.render = async () => {};
} catch (e) {
    /* older Dataview: auto-refresh is also switched off in its settings */
}

// 2. Redraw only when the newest note in this folder changes
let timer;
const inFolder = (path) => typeof path === "string" && path.startsWith(folder + "/");
const check = (file, oldPath) => {
    if (!inFolder(file && file.path) && !inFolder(oldPath)) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
        const next = latestPath();
        if (next !== shown) draw(next);
    }, 300);
};
dv.component.registerEvent(app.vault.on("create", check));
dv.component.registerEvent(app.vault.on("delete", check));
dv.component.registerEvent(app.vault.on("rename", check));
