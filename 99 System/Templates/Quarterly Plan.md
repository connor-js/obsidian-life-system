<%*
/* File name is YYYY-Qn. Dates are read back from it. */
let start = moment(tp.file.title.slice(0, 7), "YYYY-[Q]Q", true);
if (!start.isValid()) start = moment().startOf("quarter").add(1, "quarter");
start = start.clone().startOf("quarter");
const end = start.clone().endOf("quarter");
-%>
<% start.format("MMMM") %> to <% end.format("MMMM YYYY") %> · Toward [[Year Goals]]

### Quarterly Objectives
- [ ] **Goal 1:** Major achievement required this quarter
  - [ ] Month 1 target
  - [ ] Month 2 target
  - [ ] Month 3 target
- [ ] **Goal 2:** Major achievement required this quarter
  - [ ] Month 1 target
  - [ ] Month 2 target
  - [ ] Month 3 target
