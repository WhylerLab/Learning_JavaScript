let hour = 14;
let isWeekend = false;
let greeting = "";


if (hour < 12) {
    greeting = "Good morning";
} else if (hour < 18) {
	greeting = "Good day";
} else {
	greeting = "Good evening"
}


let dayType = (isWeekend) ? "weekend" : "workday";


document.getElementById("demo").innerHTML = greeting + " - " + dayType;