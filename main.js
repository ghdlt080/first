document.getElementById('generate-btn').addEventListener('click', () => {
    const numbers = [];
    while (numbers.length < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        if (!numbers.includes(randomNumber)) {
            numbers.push(randomNumber);
        }
    }

    const numberElements = document.querySelectorAll('.number');
    numbers.sort((a, b) => a - b);
    numberElements.forEach((element, index) => {
        element.textContent = numbers[index];
        element.style.backgroundColor = getNumberColor(numbers[index]);
        element.style.color = 'white';
    });
});

function getNumberColor(number) {
    if (number <= 10) return '#fbc400'; // Yellow
    if (number <= 20) return '#69c8f2'; // Blue
    if (number <= 30) return '#ff7272'; // Red
    if (number <= 40) return '#aaa'; // Gray
    return '#b0d840'; // Green
}