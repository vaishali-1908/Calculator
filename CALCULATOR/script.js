const display = document.getElementById('display');
let lastChar = '';

function appendValue(val) {
  const operators = ['+', '-', '*', '/'];

 
  if(display.value === '' && operators.includes(val)) return;

  
  if(operators.includes(val) && operators.includes(lastChar)) return;

  display.value += val;
  lastChar = val;
}

function clearDisplay() {
  display.value = '';
  lastChar = '';
}

function calculateResult() {
  if(display.value === '') return;

  try {
    display.value = eval(display.value);
    lastChar = '';
  } catch(err) {
    alert('Invalid Expression');
  }
}
