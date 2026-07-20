document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');

    if (!form) return;

    const messageBox = document.createElement('p');
    messageBox.className = 'form-message';
    messageBox.style.marginTop = '10px';
    messageBox.style.fontSize = '14px';
    messageBox.style.textAlign = 'center';
    form.insertAdjacentElement('afterend', messageBox);

    const isSignUpPage = window.location.pathname.includes('Sing-up.html');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const values = Object.fromEntries(formData.entries());

        if (isSignUpPage) {
            const fullName = (values['Full Name'] || '').trim();
            const username = (values.Username || '').trim();
            const email = (values.Email || '').trim();
            const password = (values.password || '').trim();

            if (!fullName || !username || !email || !password) {
                showMessage('Please fill in all fields.', 'error');
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            const userExists = users.some(
                (user) => user.username === username || user.email === email
            );

            if (userExists) {
                showMessage('Username or email already exists.', 'error');
                return;
            }

            users.push({ fullName, username, email, password });
            localStorage.setItem('registeredUsers', JSON.stringify(users));
            showMessage('Account created successfully! Redirecting to sign in...', 'success');

            setTimeout(() => {
                window.location.href = './Sign-in.html';
            }, 1200);
        } else {
            const username = (values.username || '').trim();
            const password = (values.password || '').trim();

            if (!username || !password) {
                showMessage('Please enter your username and password.', 'error');
                return;
            }

            const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            const foundUser = users.find(
                (user) => user.username === username && user.password === password
            );

            if (!foundUser) {
                showMessage('Invalid username or password.', 'error');
                return;
            }

            showMessage(`Welcome back, ${foundUser.fullName}!`, 'success');

            setTimeout(() => {
                window.location.href = './index.html';
            }, 1000);
        }
    });

    function showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.style.color = type === 'success' ? '#2e7d32' : '#c0392b';
    }
});
