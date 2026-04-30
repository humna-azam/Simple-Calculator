function calculate() {
    // 1. Values ko numbers mein convert karein
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    
    // 2. Dropdown se operator ki value lein
    let op = document.getElementById("operator").value;
    
    // 3. Result wala element select karein
    let res = document.getElementById("resValue");

    let finalResult;

    // 4. Logic check karein (Values match honi chahiye HTML se)
    if (op === "add") {
        finalResult = n1 + n2;
    } else if (op === "sub") {
        finalResult = n1 - n2;
    } else if (op === "mult") {
        finalResult = n1 * n2;
    } else if (op === "div") {
        if (n2 === 0) {
            finalResult = "Can't divide by 0";
        } else {
            finalResult = n1 / n2;
        }
    } else {
        finalResult = "Invalid Selection";
    }

    // 5. Result ko screen par dikhayein
    res.innerHTML = finalResult;
}