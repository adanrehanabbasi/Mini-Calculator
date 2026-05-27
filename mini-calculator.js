function add() {
    let a= parseFloat(document.getElementById("num1").value);
    let b= parseFloat(document.getElementById("num2").value);
    let result= a+b;
    document.getElementById("result").innerHTML="Result: " + result;
}

function sub() {
    let a= parseFloat(document.getElementById("num1").value);
    let b= parseFloat(document.getElementById("num2").value);
    let result= a-b;
    document.getElementById("result").innerHTML="Result: " + result;
}

function multiple() {
    let a= parseFloat(document.getElementById("num1").value);
    let b= parseFloat(document.getElementById("num2").value);
    let result= a*b;
    document.getElementById("result").innerHTML="Result: " + result;
}

function divide() {
    let a= parseFloat(document.getElementById("num1").value);
    let b= parseFloat(document.getElementById("num2").value);
    let result= a/b;
    document.getElementById("result").innerHTML="Result: " + result;
}