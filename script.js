const form = document.getElementById("registrationForm");
const successBox = document.getElementById("successBox");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const course = document.getElementById("course").value;
  const genderInput = document.querySelector('input[name="gender"]:checked');
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  const errorIds = [
    "nameError",
    "emailError",
    "mobileError",
    "courseError",
    "genderError",
    "passwordError",
    "confirmPasswordError"
  ];
  errorIds.forEach((id) => (document.getElementById(id).textContent = ""));
  successBox.classList.add("hidden");

  let isValid = true;

  if (fullName.length < 3) {
    document.getElementById("nameError").textContent =
      "Full name must be at least 3 characters long.";
    isValid = false;
  }


  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById("emailError").textContent =
      "Please enter a valid email address.";
    isValid = false;
  }

  const mobileRegex = /^[0-9]{10}$/;
  if (!mobileRegex.test(mobile)) {
    document.getElementById("mobileError").textContent =
      "Please enter a valid 10-digit mobile number.";
    isValid = false;
  }
  if (course === "") {
    document.getElementById("courseError").textContent =
      "Please select a course.";
    isValid = false;
  }
  if (!genderInput) {
    document.getElementById("genderError").textContent =
      "Please select your gender.";
    isValid = false;
  }
  if (password.length < 6) {
    document.getElementById("passwordError").textContent =
      "Password must be at least 6 characters long.";
    isValid = false;
  }
  if (confirmPassword !== password || confirmPassword === "") {
    document.getElementById("confirmPasswordError").textContent =
      "Passwords do not match.";
    isValid = false;
  }
  if (isValid) {
    successBox.innerHTML = `
      <strong>Registration Successful!</strong><br>
      Name: ${fullName}<br>
      Email: ${email}<br>
      Course: ${course} | Gender: ${genderInput.value}
    `;
    successBox.classList.remove("hidden");
    form.reset();
  }
});