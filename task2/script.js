const consoleLog = document.querySelector('#consoleLog');
const alertItem = document.querySelector('#alert');
const promptItem = document.querySelector('#prompt');

consoleLog.nextElementSibling.textContent = 'Пример использования команды console.log';
alertItem.nextElementSibling.textContent = 'Пример использования команды алерт()';
promptItem.nextElementSibling.textContent = 'Пример использования команды prompt';

consoleLog.addEventListener('click', function() {
    alert('Метод console.log() используется для вывода информации в консоль разработчика');
});
alertItem.addEventListener('click', function() {
    alert('Функция alert() выводит всплывающее окно с сообщением для пользователя');
});
promptItem.addEventListener('click', function() {
    alert('Функция prompt() отображает окно с полем ввода, позволяя пользователю ввести текст');
});