const numberInput = document.getElementById('numberInput');
const findButton = document.getElementById('findButton');
const resultDisplay = document.getElementById('resultDisplay');
const errorDisplay = document.getElementById('errorDisplay');

findButton.addEventListener('click', async () => {
    resultDisplay.classList.add('hidden');
    errorDisplay.classList.add('hidden');
    resultDisplay.textContent = '';
    errorDisplay.textContent = '';

    findButton.textContent = 'Loading...';
    findButton.disabled = true;

    const inputVal = numberInput.value;
    const number = parseInt(inputVal, 10);

    if (inputVal === '' || isNaN(number)) {
        errorDisplay.textContent = 'Please enter a valid number.';
        errorDisplay.classList.remove('hidden');
        findButton.textContent = 'Find a Fact';
        findButton.disabled = false;
        return;
    }

    const response = await fetch(`https://apis.ccbp.in/numbers-fact?number=${number}`).catch(() => null);

    if (response && response.ok) {
        const data = await response.json();
        resultDisplay.textContent = data.fact;
        resultDisplay.classList.remove('hidden');
    } else {
        errorDisplay.textContent = 'Could not fetch a fact. Try another number.';
        errorDisplay.classList.remove('hidden');
    }

    findButton.textContent = 'Find a Fact';
    findButton.disabled = false;
});

numberInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') findButton.click();
});
