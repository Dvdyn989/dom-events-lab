/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/

/*-------------------------------- Functions --------------------------------*/

const buttons = document.querySelectorAll('.button');
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    console.log(event.target.innerText);
    // Future logic to capture the button's value would go here...
  });
});

const calculator = document.querySelector('#calculator');
calculator.addEventListener('click', (event) => {
  // This log is for testing purposes to verify we're getting the correct value
  // You have to click a button to see this log
  console.log(event.target.innerText);

  // Example
  if (event.target.classList.contains('number')) {
    // Do something with a number
    function addNum (num1, num2) {
        return num1 + num2; //run code to get a return
    }
    calculator.querySelector(".button-equals").addEventListener("click", addNum); //click equal sign, run function?
    console.log(addNum(9,9));
  }

  // Example
  if (event.target.innerText === '*') {
    // Do something with this operator
    function multiplyNum (x,y) {
        return x * y; //run code to get a return
    }
  }
  console.log(multiplyNum(9,9)); //* in code, multiply number
});
