// Create a repo with example code for how you would use the skills you have learned from Unit 0 in your application.  Keep in mind: you will not be building a complete application!  You are instead creating examples of code that might need to exist in this application, using the skills you have learned in Unit 0.

// The code in your repo should:
// Include commented pseudocode to break down the logic for what you are trying to accomplish in each example.
// Use console logs to test your outputs and ensure your code works as expected.
// Follow all of the syntax rules and conventions you have learned about in Unit 0.
// Include comments to identify where the skill from each module is represented in the code.
// You’ll have comments to explain 6 total skills. One from each of the following modules:

// Covers all required Unit 0 skills:
// Values/Data Types: let, numbers, strings
// Operations: math in daysBetween()
// Logic: if/else
// Arrays: .map(), .reduce()
// Objects: 2d array
// String building: summary line

// ===============================================================================
//   Pseudocode (what this file shows):
//   - get DPO = days between ovulation and today
//   - helper: daysLength(), addDays()
//   - store period history as array of objects
//   - compute period cycle per month (map)
//   - compute cycle days in between (start→next start), avg cycle (reduce)
//   - predict next period; compute late days
//   - simple logic: DPO window + late-days rules
//   - build final summary line
// ================================================================================


// Values, Data Types, and Operations
// Stringing Characters Together
// 1. get Days Past Ovulation
let ovulationDay = "2025-10-01";
let today = new Date().toISOString().slice(0, 10); // automatically use today's date
// 2. basic function to get the different days between two date
// 2.1 helper to calculate the days in between
function daysLength(start, end){
    const pL = new Date(end) - new Date(start);
    return Math.floor(pL /(1000 * 60 * 60 * 24));
}
let dpo = daysLength(ovulationDay, today);
console.log("DPO: " + dpo);

// 2.2 helper to get the next cycle dayte
function addDays(startDate, cycle){
    const d = new Date(startDate);
    d.setDate(d.getDate() + cycle);
    return d.toISOString().slice(0, 10);
}
let test = addDays("2025-10-01", 30);
console.log("test addDays: " + test);
// ==============================
// (creating and using objects + building arrays)
//===============================
// 3. get period data 
let periodData =[
  { start: "2025-01-03", end: "2025-01-09" },
  { start: "2025-02-05", end: "2025-02-11" },
  { start: "2025-03-06", end: "2025-03-11" },  
  { start: "2025-04-07", end: "2025-04-13" },    
]

//===============================
// using array method
//===============================
// 4. get period cycle length 
// Using Arrays: .map() 
let periodlenghth = periodData.map(period => daysLength(period.start, period.end));
console.log("Period length list:", periodlenghth);

// 5. Period Prediction 
// 5.1 calculate the days in between two period -> store in an array
// Using Arrays: .slice() + .map()
let cycle = periodData.slice(0, -1).map(
    (p, i) => daysLength(p.start, periodData[i + 1].start)
);
console.log("Cycle days: ", cycle);

// 5.2 predict next period with average period cycle
// .reduce()
let aveCycle = Math.round(cycle.reduce((sum, c) => sum + c, 0) / cycle.length);
console.log("aveCycle days: ",aveCycle);

// 5.3 find the record on target month
// Using Arrays: .filter()
const targetMonth = "2025-03";
const periodsInMonth = periodData.filter(p => p.start.startsWith(targetMonth));
console.log("Periods in month:", periodsInMonth);

// ==============================
// Stringing Characters Together - summary result
// ==============================
let lastPeriod = periodData[periodData.length - 1].start;
let nextPeridPredition = addDays(lastPeriod, aveCycle);
let lateDays = daysLength(nextPeridPredition, today);
let summaryResult = `Next period predition: ${nextPeridPredition}. Late period days are ${Math.max(0, lateDays)}`;
console.log("Summary record for the coming month is: ", summaryResult);

// 5.3 final results
let final = `Next period was due on: ${nextPeridPredition}.`
console.log("Final:" + final);

// 6. get preganent test
//===============================
// Creating and Using Objects
//===============================
let testResult = {
    date: today,
    result: "positive",
    note: "faint line seen"
}
//===============================
// Control Structures and Logic
//===============================
if (dpo >= 10 && dpo <= 14) {
    console.log(" Time to take an ovolating test in the morning");
} else {
    console.log ("Keep tracking the date and symptem");
}
if (lateDays > 2) {
    if (lateDays < 7) {
        console.log("Your period is late. Please take a pregnancy test!");
    } else {
        if (testResult.result === "positive") {
            console.log("congratulations, you are preganet.");
        } else {
            console.log("Your period is supper late, please see the doctor or try preganancy test again.");
        }
    }
} else {
  console.log("Everything seems okay.");
}

// Keep in mind that you may use multiple skills on one line of code–just make sure you explain each skill in the comment.

