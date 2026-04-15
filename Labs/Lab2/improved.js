const passwordInput = document.getElementById('password');
const togglePasswordButton = document.getElementById('togglePassword');

togglePasswordButton.addEventListener('click', function () {
    const show = passwordInput.type === 'password';
    passwordInput.type = show ? 'text' : 'password';
    togglePasswordButton.textContent = show ? 'Hide' : 'Show';
    togglePasswordButton.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    passwordInput.focus();
});

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const usernameInput = document.getElementById('username');
    const username = usernameInput.value;
    const password = passwordInput.value;
    const message = document.getElementById('message');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');
    
    // Clear previous errors
    usernameError.textContent = '';
    passwordError.textContent = '';
    usernameInput.setAttribute('aria-invalid', 'false');
    passwordInput.setAttribute('aria-invalid', 'false');
    
    let isValid = true;
    
    if (username.trim() === '') {
        usernameError.textContent = 'Username is required';
        usernameInput.setAttribute('aria-invalid', 'true');
        isValid = false;
    }
    
    if (password.trim() === '') {
        passwordError.textContent = 'Password is required';
        passwordInput.setAttribute('aria-invalid', 'true');
        isValid = false;
    }
    
    if (!isValid) {
        if (username.trim() === '') {
            usernameInput.focus();
        } else {
            passwordInput.focus();
        }
    }

    if (isValid) {
        if (username === 'admin' && password === 'password') {
            message.textContent = 'Login successful!';
            message.style.color = 'green';
        } else {
            message.textContent = 'Invalid username or password.';
            message.style.color = 'red';
        }
    } else {
        message.textContent = 'Please correct the errors above.';
        message.style.color = 'red';
    }
});
