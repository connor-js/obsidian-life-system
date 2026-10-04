<%*
/* File name is YYYY-MM-Meta, named after the month being planned.
   The review half looks back at the month before it. */
let month = moment(tp.file.title.slice(0, 7), "YYYY-MM", true);
if (!month.isValid()) month = moment();
month = month.clone().startOf("month");
const previous = month.clone().subtract(1, "month");
-%>
Plan for <% month.format("MMMM YYYY") %> · Review of <% previous.format("MMMM YYYY") %> · [[<% month.format("YYYY-[Q]Q") %>]]

### Monthly Planning
- [ ] **Project 1:** Objective for this month ^project1
  - [ ] Key milestone 1
  - [ ] Key milestone 2
- [ ] **Project 2:** Objective for this month ^project2
  - [ ] Key milestone 1
  - [ ] Key milestone 2

### Monthly Meta Review
- [ ] **Progress:** Which quarterly goals advanced last month?
  - 
- [ ] **Bottlenecks:** What systemic issues need fixing?
  - 
- [ ] **Habits:** Did I keep up my daily and weekly living standards? (Yes/No/Why)
  - 
