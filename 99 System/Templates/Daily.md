<%*
/* The note's date comes from its file name (YYYY-MM-DD), so the weekday,
   week and quarter links and default tasks always match the day the note is for. */
let day = moment(tp.file.title, "YYYY-MM-DD", true);
if (!day.isValid()) day = moment().add(1, "day");
const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const dayName = dayNames[day.isoWeekday() - 1];
const week = day.format("GGGG-[W]WW");
const quarter = day.format("YYYY-[Q]Q");
-%>
<% dayName %> of [[<% week %>]] · [[<% quarter %>]]

Morning routine
End-of-work routine
Evening routine

<% await tp.file.include("[[99 System/Templates/Days/" + day.isoWeekday() + " " + dayName + "]]") %>
