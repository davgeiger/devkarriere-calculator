let inputNumber = 0;
let lastNumber = 0;
let lastOperator = "";

function buttonPressed(i) {
  let buttonText = document.getElementById(i).innerText;
  let input = document.getElementById("input");
  let calc = document.getElementById("calc");
  let history = document.getElementById("history-container");

  switch (buttonText) {
    case "*":
    case "/":
    case "-":
    case "+":
      if (lastNumber !== 0) {
        if (lastOperator === "=") {
          inputNumber = 0;
          lastNumber = 0;
          lastOperator = "+";
        }

        let result = calculate(lastNumber, inputNumber, lastOperator);

        if (lastOperator !== "=") {
          write_history(history, lastNumber, inputNumber, result, lastOperator);
        }

        savePrevious(Number(result), buttonText);
        write_text(new String(lastNumber), buttonText);
      } else {
        savePrevious(inputNumber, buttonText);
        write_text(input.innerText, buttonText);
      }
      break;
    case "CE":
      clear(input, calc, history);
      break;
    case "=":
      inputNumber = Number(input.innerText);
      let result = calculate(lastNumber, inputNumber, lastOperator);

      write_history(history, lastNumber, inputNumber, result, lastOperator);

      savePrevious(Number(result), "=");
      write_text(new String(lastNumber), buttonText);

      lastNumber = 0;
      inputNumber = 0;
      break;
    default: // 0 - 9
      if (input.innerText === "0") {
        input.innerText = "";
      }
      input.innerText = input.innerText + buttonText;
      inputNumber = Number(buttonText);
  }
}

function write_text(text, buttonText) {
  calc.innerText = text + " " + buttonText;
  input.innerText = "0";
}

function savePrevious(number, text) {
  lastNumber = number;
  lastOperator = text;
}

function write_history(history, lastNumber, inputNumber, result, lastOperator) {
  let x = document.createElement("p");
  x.textContent =
    lastNumber + " " + lastOperator + " " + inputNumber + " = " + result;
  history.insertBefore(x, history.children[0]);
}

function clear(input, calc, history) {
  input.innerText = "0";
  calc.innerText = "0";
  inputNumber = 0;
  lastNumber = 0;
  history.innerText = "";
}

function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
      break;
    case "-":
      return a - b;
      break;
    case "*":
      return a * b;
      break;
    case "/":
      return a / b;
      break;
  }
}
