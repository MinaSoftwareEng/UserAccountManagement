const checkbox = document.querySelector('input[name="show-password"]');
const passwordInput = document.getElementById('password');

checkbox.addEventListener('change', () => {
    passwordInput.type = checkbox.checked ? 'text' : 'password';
});
