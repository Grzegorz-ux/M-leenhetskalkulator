document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('convertBtn').addEventListener('click', convert);

  function convert() {
    let value = document.getElementById('valueInput').value;
    let category = document.getElementById('conversionType').value;
    let results = document.getElementById('results');

    // --- Walidacja ---
    value = value.trim(); // usuwa spacje

    if (value === '' || !isFinite(value)) {
      results.innerHTML = '⚠️ Skriv inn et gyldig tall!';
      return;
    }

    value = Number(value);
    let output = '';

    // --- Konwersje długości ---
    if (category === 'length') {
      output += `${value} cm = ${(value / 100).toFixed(2)} m<br>`;
      output += `${value} m = ${(value * 100).toFixed(2)} cm<br>`;
    }

    // --- Konwersje wagi ---
    else if (category === 'weight') {
      output += `${value} kg = ${(value * 1000).toFixed(0)} g<br>`;
      output += `${value} g = ${(value / 1000).toFixed(2)} kg<br>`;
    } else {
      output = 'Ukjent konverteringstype!';
    }

    results.innerHTML = output;
  }
});
