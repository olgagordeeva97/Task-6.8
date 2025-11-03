const textInput = document.getElementById('textInput');
const duplicateField = document.getElementById('duplicateField');
const submitBtn = document.getElementById('submitBtn');

textInput.addEventListener('input', () => {
    duplicateField.textContent = textInput.value;
});

submitBtn.addEventListener('click', () => {
    console.log(textInput.value);
    textInput.value = '';
    duplicateField.textContent = '';
});