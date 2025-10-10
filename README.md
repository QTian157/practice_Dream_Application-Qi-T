# Dream Application – PregnancyTrack

### App Overview
This project is part of **LaunchCode Foundations Unit 0 Final Practice**.  
My idea is to build an app called **PregnancyTrack**. This app is designed to help users record and monitor their menstrual cycle, ovulation days, symptoms and test results. 

The goal is to provide reminders and predictions based on the user's input data.

### What This Code Demonstrates
This file (`dream_application.js`) shows how I would use the JavaScript concepts learned in Unit 0 to build part of my app logic.

| Module | Skill Demonstrated | Description |
|:-------|:------------------|:-------------|
| **Values, Data Types, and Operations** | Working with numbers, strings, and date differences | Used math to calculate DPO and cycle days |
| **Stringing Characters Together** | Combining strings and variables | Built messages like `"You are on DPO ${dpo). Please test in the morning.` |
| **Control Structures and Logic** | `if / else` and nested conditions | Decided when to send reminders based on DPO and late days |
| **Building Arrays** | Storing multiple records in one array | Created `periodData` to keep all past period start/end dates |
| **Using Arrays** | `.map()`, `.slice()`, `.reduce()`, `.filter()` | Calculated period lengths, average cycles, and found records by month |
| **Creating and Using Objects** | Organizing related data into one structure | Used `{ date, dpo, result }` for test records |

### How to Run
1. Open the file `dream_application.js` in VS Code or Replit.  
2. Run the file using Node.js:  
   ```bash
   node dream_application.js
