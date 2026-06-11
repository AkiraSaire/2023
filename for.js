let email = "";
let verificationCode = "";

function sendCode() {
  email = document.getElementById("email").value;
  
  if (email === "") {
    document.getElementById("message").innerHTML = "Please fill up the email field.";
  } else {
    //TODO: send verification code to email using backend API try and error
    verificationCode = "1234"; //temporary code for testing
    document.getElementById("code-section").style.display = "block";
  }
} 
/*
function sendCode() {
    email = document.getElementById("email").value;
    
    if (email === "") {
      document.getElementById("message").innerHTML = "Please fill up the email field.";
    } else {
      //TODO: send verification code to email using backend API
      verificationCode = Math.floor(Math.random() * 9000) + 1000;
      document.getElementById("code-section").style.display = "block";
    }
  } */

function checkCode() {
  let code = document.getElementById("code").value;
  if (code === verificationCode) {
    document.getElementById("code-section").style.display = "none";
    document.getElementById("password-section").style.display = "block";
  } else {
    document.getElementById("message").innerHTML = "Invalid verification code.";
  }
}

function resetPassword() {
  let password = document.getElementById("password").value;
  if (password === "") {
    document.getElementById("message").innerHTML =  "<span style='font-size:15px; '> Please fill up the password field.</span>";
  } else {
    //TODO: reset password using backend API try and error
    document.getElementById("message").innerHTML = "Password successfully reset.";
  }
}
