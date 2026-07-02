function calcSum() {
    const num1 = parseFloat(document.getElementById("num1").value) || 0;
    const num2 = parseFloat(document.getElementById("num2").value) || 0;
    const num3 = parseFloat(document.getElementById("num3").value) || 0;

    const n1 = parseInt(num1);
    const n2 = parseInt(num2);
    const n3 = parseInt(num3);

    const sum = n1 + n2 + n3;
    
    document.getElementById("answer").textContent = "Answer: " + sum;
}

function clearFields() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("num3").value = "";
    document.getElementById("answer").textContent = "Answer Here";
}