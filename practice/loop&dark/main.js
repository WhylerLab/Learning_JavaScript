let outputFor = "";

for(let i=0; i <= 5; i++){
    outputFor += "Durchlauf:" + " " + i + "<br>";
}

document.getElementById('output_line_for').innerHTML = outputFor;


let outputDoWhile ="";
let j = 0;

do {
    outputDoWhile += "DoWhile Durchlauf" + " " + j + "<br>";
    j++;
} while (j<=5);

document.getElementById('output_line_dowhile').innerHTML = outputDoWhile;


document.getElementById('modus').addEventListener('click', function(){
    document.body.style.backgroundColor = "darkslategrey";
    document.body.style.color = "white";
    document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    this.textContent = "Dark Mode Off";
    }
);