/* ---------------------------
💎 Sign Finder Challenge
------------------------------
Create a Node.js app that determines the astrological and zodiac signs for the user based on their birthday.

Read the instructions in the README.md file in this folder.
---------------------------- */

// Import the horoscope module
import { getSign, getZodiac } from "horoscope";

// Get user input from command line
let month = Number(process.argv[2]);
let day = Number(process.argv[3]);
let year = Number(process.argv[4]);

// Validate input
if (!month || !day || !year || isNaN(month) || isNaN(day) || isNaN(year)) {
  console.log("Please enter a valid month, day, and year.");
} else {
  // Get astrological sign
  let astroSign = getSign({ month: month, day: day });

  // Get Chinese zodiac sign
  let zodiacSign = getZodiac(year);

  const birthstones = {
    1: "Garnet",
    2: "Amethyst",
    3: "Aquamarine",
    4: "Diamond",
    5: "Emerald",
    6: "Pearl",
    7: "Ruby",
    8: "Peridot",
    9: "Sapphire",
    10: "Opal",
    11: "Topaz",
    12: "Turquoise",
  };
  
  let stone = birthstones[month];
  
  console.log(
    `Your astrological sign is ${astroSign}, your zodiac sign is ${zodiacSign}, and your birthstone is ${stone}`
  );
    

}
