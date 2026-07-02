# Task Tracker

A simple task management app where you can create, update, and delete tasks. Each task has a title, description, priority level, status, and a due date. You can filter tasks by status or priority and sort them however you need. If a task is past its due date and still not done, it gets highlighted automatically. There's a small stats bar at the top that shows how many tasks are in each state at any point.

The frontend talks to a REST API built with Express, which connects to a MongoDB Atlas database. Everything updates on the page without any refresh. Toast notifications show up whenever you create, update, or delete something so you always know the action went through.

Both the frontend and backend are deployed separately on Render.
