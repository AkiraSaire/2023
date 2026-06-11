// Get the form, input fields and remember me checkbox
const loginForm = document.getElementById('login');
const usernameField = document.getElementById('username');
const passwordField = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('remember-me');

// Check if the user has previously checked the remember me checkbox and fill in the fields
if (localStorage.checkbox && localStorage.checkbox !== '') {
  rememberMeCheckbox.setAttribute('checked', 'checked');
  usernameField.value = localStorage.username;
  passwordField.value = localStorage.password;
} else {
  rememberMeCheckbox.removeAttribute('checked');
  usernameField.value = '';
  passwordField.value = '';
}

// Add an event listener to the form submit event
loginForm.addEventListener('submit', function(event) {
  // If the remember me checkbox is checked, save the username and password to localStorage
  if (rememberMeCheckbox.checked && usernameField.value !== '' && passwordField.value !== '') {
    localStorage.username = usernameField.value;
    localStorage.password = passwordField.value;
    localStorage.checkbox = rememberMeCheckbox.value;
  } else {
    localStorage.username = '';
    localStorage.password = '';
    localStorage.checkbox = '';
  }
});
