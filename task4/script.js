const link = document.getElementById('myLink');

link.addEventListener('click', function(event) {
    event.preventDefault();
    const newText = prompt('Введите новый текст');
    if (newText !== null) {
        link.textContent = newText;
    }
});