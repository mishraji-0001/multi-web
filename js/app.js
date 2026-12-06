// Multi-Web — unit converter
// Keeps the shell honest: at least one tool has to actually work.

const valueInput = document.getElementById('value');
const unitSelect = document.getElementById('unit');
const result = document.getElementById('result');

const CONVERTERS = {
  'km-mi': (v) => v * 0.621371,
  'kg-lb': (v) => v * 2.20462,
  'c-f': (v) => (v * 9) / 5 + 32,
};

function convert() {
  const v = parseFloat(valueInput.value);
  if (Number.isNaN(v)) {
    result.textContent = '—';
    return;
  }
  const fn = CONVERTERS[unitSelect.value];
  result.textContent = fn(v).toFixed(2);
}

valueInput.addEventListener('input', convert);
unitSelect.addEventListener('change', convert);

convert();
