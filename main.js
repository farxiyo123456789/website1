
let time = parseInt(prompt("Geli waqtiga (24-hour format, tusaale 13 = 1:00 PM):"));
let waterLevel = parseInt(prompt("Geli heerka biyaha (1 ilaa 5):"));

// Nested if
if (time >= 6 && time <= 18) {
  if (waterLevel <= 2) {
    console.log("Maalin fiican, heerka biyaha waa hooseeyaa.");
  } else {
    console.log("Maalin kulul, heerka biyaha waa sareeya.");
  }
} else {
  console.log("Habeen wanaagsan, biyuhu waa deggan yihiin.");
}

// Switch case
switch (waterLevel) {
  case 1:
    console.log("Heerka biyaha waa aad u hooseeya.");
    break;
  case 2:
    console.log("Heerka biyaha waa hooseeya.");
    break;
  case 3:
    console.log("Heerka biyaha waa celcelis.");
    break;
  case 4:
    console.log("Heerka biyaha waa sarreeyaa.");
    break;
  case 5:
    console.log("Heerka biyaha waa aad u sarreeya!");
    break;
  default:
    console.log("Fadlan geli tiro sax ah (1–5).");
}
//1
// Compound operators
if ((time >= 6 && time <= 18) && waterLevel >= 4) {
  console.log("Waa maalintii, biyuhuna waa sare — taxadar!");
} else if ((time < 6 || time > 18) && waterLevel <= 2) {
  console.log("Waa habeen iyo biyuhu waa hooseeyaan — xaalad ammaan ah.");
} else {
  console.log("Xaalad caadi ah.");
}


//2
if (speed > 100 && (roadType === 1 || roadType === 3)) {

  console.log("Danger! You’re driving too fast for this area!");

} else if (speed <= 100 && roadType === 2) {

  console.log("Good driving condition on the highway.");

} else if (!(speed > 0)) {

  console.log("The car is stationary.");

} else {

  console.log("Normal driving condition.");

}


//3
// Example of NOT (!)
let isWeekend = false;

if (!isWeekend) {
    console.log("🔵 You worked on a normal weekday (not weekend).");
} else {
    console.log("🟢 You worked during the weekend!");
}



