1. Project statuses

- Planning
- In Progress
- Review
- Completed

2. Project progress

- If 2 of 5 tasks are completed, progress is 40%.
- progress = completedTasks / totalTasks × 100
- Count only tasks belonging to the specific project. A task is complete when completed is true.
- If there are no tasks, progress is 0%.
- Progress is calculated from the current tasks. Do not add a progress field to Project or store progress in localStorage.
- Project status and progress are independent. When progress reaches 100%, show a dialog offering to mark the project as Completed.

3. Deletion rules

- Block client deletion if the client has at least one unfinished project.
- If all of the client's projects have the Completed status, delete the client, their projects, and all tasks associated with those projects.
- If the client has no projects, delete the client.
- Before cascade deletion, show a confirmation with the number of projects and tasks that will be deleted.

Deleting a project also deletes all of its tasks. The client remains.

When the user completes the last unfinished task and progress reaches 100%, offer to change the project status to Completed. If the user declines, keep the current status. Skip this prompt for projects that are already completed.

This prevents the dialog from appearing every time the page opens.

If the user cancels the confirmation, retain all data.
