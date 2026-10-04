<%*
/* File name is the ISO week, e.g. 2026-W41. Dates are read back from it. */
const m = tp.file.title.match(/^(\d{4})-W(\d{2})/);
let start = m ? moment(`${m[1]}-W${m[2]}-1`, "GGGG-[W]WW-E", true) : moment().add(1, "week");
if (!start.isValid()) start = moment().add(1, "week");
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
-%>
Week <% start.isoWeek() %> of <% start.isoWeekYear() %> · [[<% quarter %>]]<% crosses %> · <% range %>

### Task Bank
- [ ] **Task Name** (Est: xy)
  - [ ] Sub-step 1
  - [ ] Sub-step 2
- [ ] **Task Name** (Est: xy)
  - [ ] Sub-step 1
  - [ ] Sub-step 2
