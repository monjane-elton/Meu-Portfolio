const display = document.getElementById('display');

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function back() {
  const display = document.getElementById('display')
  display.value = display.value.slice(0, -1)
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = 'Erro';
  }
}
