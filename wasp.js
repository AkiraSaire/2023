
  function register() {
    var username = document.forms["register"]["username"].value;
    var password = document.forms["register"]["password"].value;
    var confirmPassword = document.forms["register"]["confirmPassword"].value;
    var email = document.forms["register"]["email"].value;
    var birthdate = document.forms["register"]["birthdate"].value;
    var gender = document.forms["register"]["gender"].value;

    if (username == "") {
      alert("Please enter your username.");
      return false;
    }
    if (password == "") {
      alert("Please enter your password.");
      return false;
    }
    if (confirmPassword == "") {
      alert("Please confirm your password.");
      return false;
    }
    if (password != confirmPassword) {
      alert("Passwords do not match.");
      return false;
    }
    if (email == "") {
      alert("Please enter your email.");
      return false;
    }
    if (birthdate == "") {
      alert("Please enter your birthdate.");
      return false;
    }
    if (gender == "") {
      alert("Please select your gender.");
      return false;
    }
    alert("Registration successful!");
    return true;
  }
  
  document.getElementById("register").onsubmit = function() {
    return validForm();
  };
