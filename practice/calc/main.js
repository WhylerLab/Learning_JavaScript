document.getElementById('plusBtn').addEventListener('click', function(){
    let value1 = Number(document.getElementById('value1').value);
    let value2 = Number(document.getElementById('value2').value);
    let value3 = value1 + value2;
    document.getElementById('plusRes').innerHTML = value3;
})


document.getElementById('minusBtn').addEventListener('click', function(){
    let value1 = Number(document.getElementById('value1').value);
    let value2 = Number(document.getElementById('value2').value);
    let value3 = value1 - value2;
    document.getElementById('minusRes').innerHTML = value3;
})


document.getElementById('addBtn').addEventListener('click', function(){
    let value1 = Number(document.getElementById('value1').value);
    let value2 = Number(document.getElementById('value2').value);
    let value3 = value1 * value2;
    document.getElementById('addRes').innerHTML = value3;
})


document.getElementById('subBtn').addEventListener('click', function(){
    let value1 = Number(document.getElementById('value1').value);
    let value2 = Number(document.getElementById('value2').value);
    let value3 = value1 / value2;
    document.getElementById('subRes').innerHTML = Math.round(value3*100)/100;
})


document.getElementById('everyBtn').addEventListener('click', function(){
    let value1 = Number(document.getElementById('value1').value);
    let value2 = Number(document.getElementById('value2').value);
    let plusvalue3 = value1 + value2;
    let minusvalue3 = value1 - value2;
    let addvalue3 = value1 * value2;
    let subvalue3 = value1 / value2;
    document.getElementById('plusRes').innerHTML = plusvalue3;
    document.getElementById('minusRes').innerHTML = minusvalue3;
    document.getElementById('addRes').innerHTML = addvalue3;
    document.getElementById('subRes').innerHTML = Math.round(subvalue3*100)/100;

})