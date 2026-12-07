<%*
/* File name is the ISO week + "-Review", e.g. 2026-W41-Review. Dates are read back from it. */
const m = tp.file.title.match(/^(\d{4})-W(\d{2})/);
let start = m ? moment(`${m[1]}-W${m[2]}-1`, "GGGG-[W]WW-E", true) : moment();
if (!start.isValid()) start = moment();
start = start.clone().startOf("isoWeek");
const end = start.clone().add(6, "days");
const range = start.month() === end.month()
    ? `${start.format("D")} to ${end.format("D MMM")}`
    : `${start.format("D MMM")} to ${end.format("D MMM")}`;
// A week belongs to the quarter its Thursday falls in
const quarter = start.clone().isoWeekday(4).format("YYYY-[Q]Q");
// Weeks that straddle two quarters say so, e.g. "(starts in Q3)"
const qKey = (d) => d.format("YYYY-[Q]Q");
const qLabel = (d) => (d.year() === start.clone().isoWeekday(4).year() ? d.format("[Q]Q") : d.format("YYYY-[Q]Q"));
const crosses = qKey(start) !== quarter ? ` (starts in ${qLabel(start)})`
    : qKey(end) !== quarter ? ` (runs into ${qLabel(end)})` : "";
const weekPlan = start.format("GGGG-[W]WW");
-%>
Week <% start.isoWeek() %> of <% start.isoWeekYear() %> · [[<% quarter %>]]<% crosses %> · <% range %> · [[<% weekPlan %>|Week plan]]

Measured against [[The Overview of Life]]

### Top Priorities
*The 3–4 things that matter most about how your week goes.*
- [ ] Priority 1
- [ ] Priority 2
- [ ] Priority 3

### Foundations
**Environment**
- [ ] Living and working spaces tidy
- [ ] Admin and bills handled

**Physical Health**
- [ ] Sleep on track
- [ ] Exercise on track
- [ ] Eating well

**Mindset**
- [ ] Example: handled setbacks calmly
- [ ] Example: decisions were deliberate

### Daily Habits
- [ ] Daily routines followed
- [ ] Habit 1
- [ ] Habit 2

### Weekly Habits
- [ ] Weekly habit 1 (e.g. exercise Nx)
- [ ] Weekly habit 2 (e.g. meal prep)
- [ ] Weekly habit 3 (e.g. time with friends or family)

### What I Live For
*(mirror the categories in [[The Overview of Life]])*
- [ ] Relationships
- [ ] Hobbies & Interests
- [ ] Accomplishments
- [ ] Meaning & Purpose
- [ ] Experiences

### Work Philosophy
- [ ] Plans and reviews kept up to date
- [ ] Things that came up got handled promptly
- [ ] Found one way to improve a repeated task
### Notes:

--- 

## Quarterly Goals Tracking
```dataviewjs
await dv.view("99 System/Scripts/latest-note", {
    folder: "02 Plans/Quarterly",
    pattern: "^<% quarter %>$",
    noteTitle: false,
    empty: "No quarterly plan for <% quarter %> yet.",
    style: "quiet",
});
```

### Quarterly Goals Review
- 
