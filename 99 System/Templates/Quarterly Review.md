<%*
/* File name is YYYY-Qn-Review. Dates are read back from it. */
let start = moment(tp.file.title.slice(0, 7), "YYYY-[Q]Q", true);
if (!start.isValid()) start = moment();
start = start.clone().startOf("quarter");
const end = start.clone().endOf("quarter");
-%>
Review of [[<% start.format("YYYY-[Q]Q") %>]] · <% start.format("MMMM") %> to <% end.format("MMMM YYYY") %>

## Quarterly Review
Measured against [[The Overview of Life]]

### Top Priorities
Across the quarter, how did the priorities from your weekly reviews hold up?
> 

---

### Foundations
**Environment**
Were your spaces, finances and admin kept under control, or always catching up?
> 

**Physical Health**
Did sleep, exercise and nutrition stay on track across the full quarter?
> 

**Mindset**
How did you handle stress, setbacks and difficult stretches?
> 

---

### Habits
Did your daily and weekly habits hold as habits rather than occasions?
> 

---

### What I Live For
**Relationships**
How did the relationships that matter most develop this quarter?
> 

**Hobbies & Interests**
Did your interests get the time they deserved?
> 

**Accomplishments**
What are you most proud of? Where did you fall short, and why?
> 

**Meaning & Purpose**
Does the direction of your work feel meaningful?
> 

**Experiences**
What new or memorable things happened this quarter?
> 

---

### Strategic Assessment

**What worked well this quarter?**
> 

**What didn't work, and why?**
> 

**What should change next quarter?**
> 

**Alignment: is this quarter moving you toward your [[Year Goals]] and [[Horizon Goals]]?**
> 
