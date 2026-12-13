# Requirements: Team Task Board

IT 371 mini project, project idea 3.

## 1. Purpose

A student team needs one shared place to see who is doing what. Team Task Board is a web board with three
columns where any team member can add a task, assign it to a person, and move it along as the work progresses.

**Users:** the members of one student team. Everyone has the same rights; there are no roles or logins.

## 2. Functional requirements

| ID | Requirement | User stories |
|---|---|---|
| FR1 | Add, edit and delete tasks, each with a title, a description and a person | US1, US2, US3 |
| FR2 | Three columns: To Do, In Progress, Done | US4 |
| FR3 | Move a task between columns | US5 |
| FR4 | Show the number of tasks in each column | US6 |
| FR5 (extra) | Filter the board by person, and see progress per person | US7, US8 |

## 3. User stories and acceptance criteria

### US1: Add a task (FR1)

> As a team member, I want to add a task with a title, a description and a person,
> so that the team knows what needs to be done and who does it.

- [ ] **New task** opens a form with the fields title, description, person and column.
- [ ] The title is required. Saving with an empty title, or a title of only spaces, shows
      "Give the task a title so the team knows what it is." and nothing is saved.
- [ ] The description is optional.
- [ ] The title is at most 200 characters and the description at most 2000.
- [ ] Spaces at the start and end of the title and description are removed.
- [ ] The **+** button on a column opens the form with that column already chosen.
- [ ] After saving, the task appears in its column, is briefly highlighted, and a message confirms it.

### US2: Edit a task (FR1)

> As a team member, I want to change a task's title, description, person or column,
> so that the board stays correct when plans change.

- [ ] Clicking a task's title opens the edit panel with the current values filled in.
- [ ] The same rules as in US1 apply (title required, length limits).
- [ ] If the column is changed, the panel says which column the task will move from and to.
- [ ] **Save** keeps the changes and shows "Changes saved" or "Saved and moved to …".
- [ ] Closing the panel without saving changes nothing.

### US3: Delete a task (FR1)

> As a team member, I want to delete a task that is no longer needed,
> without the risk of deleting one by accident.

- [ ] **Delete** in the edit panel first asks "Delete this task?".
- [ ] **Keep it** closes the question and keeps the task.
- [ ] **Delete task** removes the task from the board and updates the column count.
- [ ] A message with an **Undo** button appears for a few seconds. **Undo** puts the task back in the same column.

### US4: Three columns (FR2)

> As a team member, I want tasks grouped into To Do, In Progress and Done,
> so that I can see the state of the work at a glance.

- [ ] The board always shows exactly three columns, in the order To Do, In Progress, Done.
- [ ] Every task is in exactly one column.
- [ ] An empty column is still shown.

### US5: Move a task (FR3)

> As a team member, I want to move a task to another column when its status changes,
> so that everyone sees the real progress.

- [ ] Each card has arrow buttons that move it one column left or right.
- [ ] A card can be dragged and dropped onto another column.
- [ ] A task can also be moved by changing its column in the edit panel (US2).
- [ ] The move is saved: after reloading the page, the task is still in its new column.
- [ ] A message confirms the move, for example "Moved “Build the three columns” to In Progress".

### US6: Task count per column (FR4)

> As a team member, I want to see how many tasks each column has,
> so that I know how much work is left.

- [ ] Each column header shows its number of tasks.
- [ ] The top of the board shows the counts for all three columns and "N of M done" with a progress bar.
- [ ] The counts change immediately after a task is added, moved or deleted.
- [ ] The counts come from the database, so every team member sees the same numbers.

### US7: Filter by person (FR5, extra)

> As a team member, I want to see only my own tasks,
> so that I can focus on my work.

- [ ] Filter buttons above the board show **Everyone** and one button per team member.
- [ ] Choosing a person shows only that person's tasks. **Everyone** shows all tasks again.
- [ ] The filter is kept in the page address, so it survives a reload and can be shared as a link.

### US8: Team and progress overview (FR5, extra)

> As a team member, I want to see how the work is spread over the team,
> so that we can share the work fairly.

- [ ] The **Team** page shows every member with their role and their number of tasks in each column.
- [ ] The **Overview** page shows the overall progress and a table of tasks per person and column.

## 4. Non-functional requirements

| ID | Requirement | How it is met |
|---|---|---|
| NFR1 | Data is stored permanently | Tasks are saved in a PostgreSQL database; nothing is lost on reload or restart |
| NFR2 | Clear separation of parts | React frontend, our own Java (Spring Boot) REST API, database; the API is documented with Swagger |
| NFR3 | Invalid input is rejected | The API checks every request and answers with a clear error message (400 or 404) |
| NFR4 | Available online | Frontend on Vercel, API on Render, database on Neon |
| NFR5 | Works on phones and laptops | The layout adapts to narrow screens |
| NFR6 | Tested | Unit tests for the board rules and the column counts (`./mvnw test`) |
| NFR7 | Team workflow | Work is done on branches and merged into `main` through pull requests |

## 5. Out of scope

- Logins, accounts and permissions
- More than one board, or custom columns
- Due dates, priorities, comments and attachments
- Live updates without reloading when another person changes the board
