let text = "";

for (let i = 1; i <= 10; i++ ){
	if (i == 4) continue;
	text += i + " ";
}

document.getElementById("demo").innerHTML = text;