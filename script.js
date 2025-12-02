const loginForm = document.getElementById('login-form');
const forgotForm = document.getElementById('forgot-form');
const showForgotLink = document.getElementById('show-forgot');
const showLoginLink = document.getElementById('show-login');

showForgotLink.addEventListener('click', (e) => {
  e.preventDefault();
  loginForm.classList.add('hidden');
  forgotForm.classList.remove('hidden');
});

showLoginLink.addEventListener('click', (e) => {
  e.preventDefault();
  forgotForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});


loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Logged in as: ' + document.getElementById('login-username').value);
});

forgotForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Password reset link sent to: ' + document.getElementById('forgot-email').value);
});
