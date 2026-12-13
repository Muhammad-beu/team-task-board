# Acceptance test report

- **Date:** 13 December 2026
- **Where:** the live website, https://team-task-board-umber.vercel.app
- **Browser:** Chrome on a Mac laptop
- **Checked by:** the team, with help from an AI assistant

## How we tested

We checked the main parts of the board on the live website. We used one test task called "QA test",
so we did not change any of the team's real tasks. At the end we deleted the test task.

Before we started, the board had 2 tasks in To Do, 4 in In Progress and 3 in Done.

## Checks

1. **Add a task.** We clicked "New task", wrote "QA test" as the title and saved it.
   The task came in the To Do column, the To Do number went from 2 to 3, and a message said
   "Added “QA test” to To Do". **Pass**
2. **Edit a task.** We opened the task and changed the title to "QA test 2".
   After saving, the card showed the new title. **Pass**
3. **Move a task.** We clicked the right arrow on the card. It moved to In Progress,
   and the In Progress number went from 4 to 5. **Pass**
4. **Reload the page.** After a refresh, the task was still in In Progress, so the move was saved
   in the database. **Pass**
5. **Delete a task.** We opened the task and clicked Delete. The app first asked "Delete this task?".
   After we confirmed, the card was gone and the numbers went back to 2, 4 and 3. **Pass**
6. **Team and Overview pages.** The Team page showed all 4 people with their tasks. The Overview page
   showed the totals and a table with one row for each person. **Pass**

## Result

All 6 checks passed. The board was left exactly as it was before the test.

## Notes

- The first time we opened the site, it took almost 2 minutes to load because the free server was asleep.
  After that it was fast. Before a presentation, it is a good idea to open the site a few minutes early.
