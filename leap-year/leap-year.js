/*  ---------------------------
💎 Leap Year Challenge
------------------------------
Make an app that determines if a given year is a leap year! 

Read the instructions in the README.md file in this folder.
------------------------------ */

//import the moment node module 

//import moment from "moment";

//get user input

//let year = Number(ProcessingInstruction.argv[2]);
//console.log(year);

// // write a program that determines if the input year is a leap year or not
// console log that info in the terminal

/*  ---------------------------
💎 Leap Year Challenge
------------------------------
Make an app that determines if a given year is a leap year!
------------------------------ */

import moment from "moment";

// Get user input from command line
let year = Number(process.argv[2]);

// Check if input exists and is a valid number
if (!year || isNaN(year)) {
  console.log("Please enter a valid year.");
} else {
  // Use moment to check if it's a leap year
  let isLeap = moment([year]).isLeapYear();

  if (isLeap) {
    console.log(`${year} is a leap year! Phil gets a birthday! 🎉`);
  } else {
    console.log(`${year} is not a leap year. No birthday for Phil :(`);
  }
}