
  
  /*function redirectToApril() {
    const email = document.getElementById("username").value;
    if (username) {
      window.location.href = "april.html";
      return true;
    } 
  

    else {
      alert("Please enter your email.");
      return false;
    }
  }
*/



function redirectToLanding() {
  window.location.href = "landing.html";
}

function redirectToJune() {
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  if (usernameInput.value === "admin" && passwordInput.value === "admin") {
    redirectToLanding();
    alert("Welcome to MNHS Page.");
  } else if (usernameInput.value === "" || passwordInput.value === "") {
    alert("Please enter both username and password.");
   // redirectToLanding();
  }
  else {
    alert("Incorrect username or password");
  }
}

/*
function redirectToJune() {
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  if (usernameInput.value === "" || passwordInput.value === "") {
    alert("Please enter both username and password.");
  } else {
    redirectToLanding();
  }
}
*/

function updateTime() {
  var currentTime = new Date();
  var hours = currentTime.getHours();
  var minutes = currentTime.getMinutes();
  var seconds = currentTime.getSeconds();
  var month = currentTime.getMonth() + 1;
  var day = currentTime.getDate();
  var year = currentTime.getFullYear();

  if (hours < 10) {
    hours = "0" + hours;
  }

  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  var dateString = month + "/" + day + "/" + year;
  var timeString = hours + ":" + minutes + ":" + seconds;


  var timeDiv = document.getElementById("time");
  timeDiv.innerHTML = timeString + "&nbsp;&nbsp;&nbsp;" + dateString;

  setTimeout(updateTime, 1000);
}

updateTime();


  const form = document.querySelector('#register');
      
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const username = form.elements['username'].value;
    const password = form.elements['password'].value;
    const confirmPassword = form.elements['confirmPassword'].value;
    const email = form.elements['email'].value;
    const birthdate = form.elements['birthdate'].value;
    const gender = form.elements['gender'].value;
    
    // username
    if (username.length < 10 || username.length > 20) {
      alert('Username must be between 10 and 20 characters.');
      return;
    }
    
    // password
    if (password.length < 14) {
      alert('Password must be at least 14 characters long.');
      return;
    }
    
    // validate confirm password
    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    
    // validate email
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // validate birthdate
    const today = new Date();
    const birthdateDate = new Date(birthdate);
    const age = today.getFullYear() - birthdateDate.getFullYear();
    const monthDiff = today.getMonth() - birthdateDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdateDate.getDate())) {
      age--;
    }
    if (age < 18) {
      alert('You must be at least 18 years old to register.');
      return;
    }
    
    // gender
    if (gender === '') {
      alert('Please select a gender.');
      return;
    }
    
    // if all input is valid, submit the form
    alert('Form submitted successfully!');
    function redirectToLog() {
      window.location.href = "log.html";
      
    }
    form.submit();
  });
  


  

    const forms = document.getElementById('april.html');
    const rememberMe = document.getElementById('remember-me');
    
    // Load the saved username and password from localStorage, if available
    window.addEventListener('load', () => {
      const savedUsername = localStorage.getItem('username');
      const savedPassword = localStorage.getItem('password');
      if (savedUsername && savedPassword) {
        document.getElementById('username').value = savedUsername;
        document.getElementById('password').value = savedPassword;
        rememberMe.checked = true;
      }
    });
    
    