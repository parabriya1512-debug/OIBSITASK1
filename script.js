const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll("button");

let expression = "";
let lastAnswer = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "clear") {
            expression = "";
            expressionDisplay.innerText = "";
            resultDisplay.innerText = "0";
        } 
        else if (value === "del") {
            expression = expression.slice(0, -1);
            expressionDisplay.innerText = expression;
        } 
        else if (value === "ENTER") {
            try {
                let calcExpression = expression
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-")
                    .replace(/√/g, "Math.sqrt");

                lastAnswer = eval(calcExpression);
                resultDisplay.innerText = lastAnswer;
                expressionDisplay.innerText = expression;
                expression = lastAnswer.toString();
            } catch {
                resultDisplay.innerText = "Error";
            }
        } 
        else if (value === "ans") {
            expression += lastAnswer;
            expressionDisplay.innerText = expression;
        } 
        else if (value === "±") {
            expression = expression.startsWith("-")
                ? expression.slice(1)
                : "-" + expression;
            expressionDisplay.innerText = expression;
        }
        else {
            expression += value;
            expressionDisplay.innerText = expression;
        }
    });
});
