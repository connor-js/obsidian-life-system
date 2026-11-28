### Create Plans
<div class="goal-button-row">
  <a class="goal-button" href="obsidian://quickadd?choice=Create%20Daily%20Plan">Create Daily Plan</a>
  <a class="goal-button" href="obsidian://quickadd?choice=Create%20Weekly%20Plan">Create Weekly Plan</a>
  <a class="goal-button" href="obsidian://quickadd?choice=Create%20Quarterly%20Plan">Create Quarterly Plan</a>
</div>

### Create Reviews
<div class="goal-button-row">
  <a class="goal-button" href="obsidian://quickadd?choice=Create%20Weekly%20Review">Create Weekly Review</a>
  <a class="goal-button" href="obsidian://quickadd?choice=Create%20Quarterly%20Review">Create Quarterly Review</a>
  <a class="goal-button" href="obsidian://quickadd?choice=Create%20Meta%20Review">Create Meta Review</a>
</div>

```dataviewjs
await dv.view("99 System/Scripts/latest-note", {
    folder: "02 Plans/Daily",
    title: "Daily Plan",
    pattern: "^\\d{4}-\\d{2}-\\d{2}$",
    empty: "No daily notes found.",
});
```

```dataviewjs
await dv.view("99 System/Scripts/latest-note", {
    folder: "02 Plans/Weekly",
    title: "Weekly Plan",
    pattern: "^\\d{4}-W\\d{2}$",
    empty: "No weekly plans found.",
});
```

```dataviewjs
await dv.view("99 System/Scripts/latest-note", {
    folder: "03 Reviews/Weekly",
    title: "Weekly Review",
    pattern: "^\\d{4}-W\\d{2}-Review$",
    empty: "No weekly reviews found.",
});
```

```dataviewjs
await dv.view("99 System/Scripts/latest-note", {
    folder: "02 Plans/Quarterly",
    title: "Quarterly Plan",
    pattern: "^\\d{4}-Q[1-4]$",
    empty: "No quarterly plans found.",
});
```

```dataviewjs
await dv.view("99 System/Scripts/latest-note", {
    folder: "03 Reviews/Quarterly",
    title: "Quarterly Review",
    pattern: "^\\d{4}-Q[1-4]-Review$",
    empty: "No quarterly reviews found.",
});
```
