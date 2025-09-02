const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const usernamePattern = /^[a-zA-Z][a-zA-Z '-]{2,18}$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");
  errorDisplay.innerText = message;
  inputControl.classList.add("error");
  inputControl.classList.remove("success");
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector(".error");
  errorDisplay.innerText = "";
  inputControl.classList.add("success");
  inputControl.classList.remove("error");
};

const validateUsername = () => {
  const usernameValue = username.value.trim();
  if (!usernamePattern.test(usernameValue)) {
    setError(
      username,
      "Username must be 3 -19 characters, starting with a letter."
    );
  } else {
    setSuccess(username);
  }
};

const validateEmail = () => {
  const value = email.value.trim()
  if (!emailPattern.test(value)) {
    setError(email, "Enter a valid email address.");
  } else {
    setSuccess(email);
  }
};

const validatePassword = () => {
  const value = password.value.trim();
  if (!passwordPattern.test(value)) {
    setError(
      password,
      "Password must be 8+ characters, with uppercase, lowercase, and a number."
    );
  } else {
    setSuccess(password);
  }
}; 



username.addEventListener("blur", validateUsername);
email.addEventListener("blur", validateEmail);
password.addEventListener("blur", validatePassword);
