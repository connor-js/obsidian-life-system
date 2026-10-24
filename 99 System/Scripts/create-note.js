/*
 * Life System: note creator (QuickAdd user script)
 * --------------------------------------------------------------
 * Every "Create ..." button on the Dashboard runs this script through a
 * QuickAdd macro. Each macro passes which note to make via the "Note"
 * setting. The script:
 *   1. works out which day / week / month / quarter the note is for,
 *   2. names the file in the same format the templates read their
 *      dates from (so title and content can never disagree),
 *   3. creates it from its Templater template, or, if it already exists,
 *      just tells you instead of making a duplicate,
 *   4. scrolls the Dashboard (in the same tab) down to that note's section.
 *
 * Date rules
 *   - Until 4am counts as the previous day ("tonight" after midnight).
 *   - Weeks are standard ISO weeks (Monday to Sunday), named like 2026-W41.
 *     Week 1 is the week containing the year's first Thursday, so a week
 *     never gets split across two years.
 */

const DAY_ROLLOVER_HOUR = 4;

const NOTES = {
  daily: {
    section: "Daily Plan", // its block title on the Dashboard
    label: "Daily note",
    folder: "02 Plans/Daily",
    template: "99 System/Templates/Daily.md",
    // Morning (4am to noon): today's note if you haven't made it, else tomorrow's.
    // Afternoon, evening, after midnight: plans the next day.
    target(now, exists) {
      const today = logicalDay(now);
      const morning = now.hour() >= DAY_ROLLOVER_HOUR && now.hour() < 12;
      if (morning && !exists(dayName(today))) return dayName(today);
      return dayName(today.clone().add(1, "day"));
    },
  },
  weeklyPlan: {
    section: "Weekly Plan", // its block title on the Dashboard
    label: "Weekly plan",
    folder: "02 Plans/Weekly",
    template: "99 System/Templates/Weekly Plan.md",
    // Mon to Wed: this week's plan if it's missing. Otherwise next week.
    target(now, exists) {
      const today = logicalDay(now);
      if (today.isoWeekday() <= 3 && !exists(weekName(today))) return weekName(today);
      return weekName(today.clone().add(1, "week"));
    },
  },
  weeklyReview: {
    section: "Weekly Review", // its block title on the Dashboard
    label: "Weekly review",
    folder: "03 Reviews/Weekly",
    template: "99 System/Templates/Weekly Review.md",
    // Mon/Tue: reviews the week that just ended. Wed to Sun: this week.
    target(now) {
      const today = logicalDay(now);
      const week = today.isoWeekday() <= 2 ? today.clone().subtract(1, "week") : today;
      return weekName(week) + "-Review";
    },
  },
  quarterlyPlan: {
    section: "Quarterly Plan", // its block title on the Dashboard
    label: "Quarterly plan",
    folder: "02 Plans/Quarterly",
    template: "99 System/Templates/Quarterly Plan.md",
    // First month of a quarter: this quarter if missing. Otherwise next quarter.
    target(now, exists) {
      const today = logicalDay(now);
      const firstMonth = today.month() % 3 === 0;
      if (firstMonth && !exists(quarterName(today))) return quarterName(today);
      return quarterName(today.clone().startOf("quarter").add(1, "quarter"));
    },
  },
  quarterlyReview: {
    section: "Quarterly Review", // its block title on the Dashboard
    label: "Quarterly review",
    folder: "03 Reviews/Quarterly",
    template: "99 System/Templates/Quarterly Review.md",
    // First two weeks of a quarter: reviews the quarter that just ended.
    target(now) {
      const today = logicalDay(now);
      const justStarted = today.month() % 3 === 0 && today.date() <= 14;
      const q = justStarted ? today.clone().startOf("quarter").subtract(1, "quarter") : today;
      return quarterName(q) + "-Review";
    },
  },
  metaReview: {
    label: "Meta review",
    folder: "03 Reviews/Meta",
    template: "99 System/Templates/Meta Review.md",
    open: true, // not shown on the Dashboard, so open it once created
    // Plans a month and reviews the one before it. From the 20th on it
    // plans next month, before that it plans the current month.
    target(now) {
      const today = logicalDay(now);
      const month = today.date() >= 20 ? today.clone().startOf("month").add(1, "month") : today;
      return month.format("YYYY-MM") + "-Meta";
    },
  },
};

// ---------- naming (the templates parse these exact formats) ----------
function logicalDay(now) {
  return now.clone().subtract(DAY_ROLLOVER_HOUR, "hours").startOf("day");
}
function dayName(m) {
  return m.format("YYYY-MM-DD");
}
function weekName(m) {
  // Standard ISO week name, e.g. 2026-W41 (GGGG = the ISO week's own year)
  return m.format("GGGG-[W]WW");
}
function quarterName(m) {
  return m.format("YYYY-[Q]Q");
}

function resolveTarget(kind, now, exists) {
  const note = NOTES[kind];
  if (!note) throw new Error(`Unknown note type "${kind}"`);
  return note.target(now, exists || (() => false));
}

// ---------- Dashboard: jump to a section ----------
const DASHBOARD = "Dashboard.md";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitFor(test, timeout) {
  for (let waited = 0; waited <= timeout; waited += 100) {
    const result = test();
    if (result) return result;
    await sleep(100);
  }
  return null;
}

// The page's visible scroll area (each view mode keeps its own; one is hidden)
function visibleScroller(view) {
  return [...view.containerEl.querySelectorAll(".cm-scroller, .markdown-preview-view")].find(
    (el) => el.offsetParent !== null
  );
}

// Scrolls the Dashboard ONCE, smoothly, to a section's heading. It waits first
// until that section's box is showing `name` (a just-created note takes a moment
// to appear), so the page doesn't jump, flash through the redraw, then jump again.
async function revealOnDashboard(app, title, name, justCreated) {
  // Use the Dashboard tab that's already open (where the button was clicked)
  let leaf = app.workspace
    .getLeavesOfType("markdown")
    .find((l) => l.view.file && l.view.file.path === DASHBOARD);
  if (!leaf) {
    const file = app.vault.getAbstractFileByPath(DASHBOARD);
    if (!file) return;
    leaf = app.workspace.getLeaf(false);
    await leaf.openFile(file);
  }
  // Bring it forward without focusing the editor (focusing can yank the scroll back to the cursor)
  if (app.workspace.activeLeaf !== leaf) app.workspace.setActiveLeaf(leaf, { focus: false });
  const view = leaf.view;

  const findHeading = () =>
    [...view.containerEl.querySelectorAll(".clean-sync-embed h2")].find(
      // offsetParent is null for the hidden copy of the page kept for the other view mode
      (h) => h.offsetParent !== null && h.textContent.trim() === title
    );
  // Ready = the section's box has switched to this note
  // (a just-created note takes a moment to replace the previous one)
  const ready = () => {
    const heading = findHeading();
    const box = heading && heading.closest(".clean-sync-embed");
    if (!box || !box.querySelector(".sync-container")) return null;
    // (data-note is set by latest-note.js; fall back to the note's title if it's missing)
    const header = box.querySelector(".sync-embed-header");
    const showing = box.dataset.note !== undefined ? box.dataset.note : header && header.textContent.trim();
    return showing === name ? heading : null;
  };

  // Where the section's block starts in the file (for when it isn't drawn yet)
  const lines = (await app.vault.cachedRead(view.file)).split("\n");
  let blockLine = lines.findIndex((l) => l.includes(`title: "${title}"`));
  while (blockLine > 0 && !lines[blockLine].startsWith("```")) blockLine--;

  // Live Preview only draws what's near the screen, so a far-off section's heading
  // may not exist yet. The editor still knows roughly where that block sits; head
  // there, and switch to the real heading as soon as it's drawn.
  const scroller = visibleScroller(view);
  if (!scroller) return;
  const estimate = () => {
    const cm = view.getMode() === "source" && view.editor && view.editor.cm;
    if (!cm || blockLine < 0) return null;
    const block = cm.lineBlockAt(cm.state.doc.line(blockLine + 1).from);
    return scroller.scrollTop + cm.documentTop + block.top - scroller.getBoundingClientRect().top - 16;
  };

  // Reading view has no estimate: bring the area on screen the plain way first
  if (!findHeading() && view.getMode() === "preview" && blockLine >= 0) {
    try {
      view.currentMode.applyScroll(blockLine);
    } catch (e) {}
    await sleep(100);
  }

  // A just-created note needs a moment to replace the previous one in its box.
  // If the box is drawn, wait until it shows the new note. If it isn't (yet), the
  // editor may still draw it just off-screen with the old note and swap ~300ms
  // later, so give that time to happen before setting off.
  if (findHeading()) await waitFor(ready, 3000);
  else if (justCreated) await sleep(500);
  await sleep(50); // let the box settle its height
  glideTo(scroller, findHeading, estimate);
}

// Smooth scroll that re-measures its target every frame: the heading itself once
// it's drawn, the editor's estimate of its block until then. Boxes above it load
// as they come into view and grow mid-scroll, so a fixed target would stop short.
// Afterwards it holds the heading in place briefly while those boxes settle.
// Any scrolling by you (wheel, touch, click, key) stops it straight away.
function glideTo(scroller, findHeading, estimate, duration = 500, settle = 700) {
  const targetOf = () => {
    const heading = findHeading();
    if (heading)
      return heading.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 16;
    return estimate();
  };
  const start = scroller.scrollTop;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  let stopped = false;
  const stop = () => (stopped = true);
  const events = ["wheel", "touchstart", "pointerdown", "keydown"];
  events.forEach((e) => window.addEventListener(e, stop, { passive: true, capture: true }));
  const finish = () => events.forEach((e) => window.removeEventListener(e, stop, { capture: true }));

  const t0 = performance.now();
  const step = (now) => {
    if (stopped) return finish();
    const target = targetOf();
    if (target !== null) {
      const t = Math.min(1, (now - t0) / duration);
      scroller.scrollTop = t < 1 ? start + (target - start) * ease(t) : target;
    }
    // keep going until the real heading is drawn and settled (or give up after 3s)
    const elapsed = now - t0;
    if (elapsed < 3000 && (elapsed < duration + settle || !findHeading())) requestAnimationFrame(step);
    else finish();
  };
  requestAnimationFrame(step);
}

// ---------- QuickAdd entry point ----------
async function entry(params, settings) {
  const { app, obsidian } = params;
  const Notice = obsidian.Notice;
  const kind = (settings && settings["Note"]) || "daily";
  const note = NOTES[kind];
  if (!note) {
    new Notice(`Life System: unknown note type "${kind}"`);
    return;
  }

  const pathFor = (name) => `${note.folder}/${name}.md`;
  const exists = (name) => !!app.vault.getAbstractFileByPath(pathFor(name));
  const name = note.target(window.moment(), exists);

  const existing = app.vault.getAbstractFileByPath(pathFor(name));
  if (existing) {
    new Notice(`${note.label} ${name} already exists`);
    if (note.open) await app.workspace.getLeaf("tab").openFile(existing);
    if (note.section) await revealOnDashboard(app, note.section, name, false);
    return;
  }

  const templater = app.plugins.plugins["templater-obsidian"];
  const template = app.vault.getAbstractFileByPath(note.template);
  if (!templater || !template) {
    new Notice("Life System: Templater or the template file is missing");
    return;
  }

  const file = await templater.templater.create_new_note_from_template(
    template,
    note.folder,
    name,
    false
  );
  if (!file) return;
  new Notice(`Created ${note.label.toLowerCase()} ${name}`);
  if (note.open) await app.workspace.getLeaf("tab").openFile(file);
  if (note.section) await revealOnDashboard(app, note.section, name, true);
}

module.exports = {
  entry,
  resolveTarget,
  settings: {
    name: "Life System: create note",
    author: "",
    options: {
      Note: {
        type: "dropdown",
        defaultValue: "daily",
        options: Object.keys(NOTES),
      },
    },
  },
};
