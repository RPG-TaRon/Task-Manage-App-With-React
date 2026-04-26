1. How did you ensure unique keys for your list items?
I used each task's id as the key because every task has its own unique id. 

2. What considerations did you make when implementing the filtering functionality?
I made the filters optional, so if the user selects “all,” it does not filter that category. If they pick a status or priority, only matching tasks show.

3. How did you handle state updates for task status changes?
I used .map() to go through the tasks. If the task id matches, I return a copy of that task with the new status. The other tasks stay the same.

4. What challenges did you face when implementing conditional rendering?
The main challenge was deciding when to show different things, like showing “No tasks found” when the list is empty or changing styles based on status and priority.