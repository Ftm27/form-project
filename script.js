document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    let username = document.getElementById("username");
    let email = document.getElementById("email");
    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");
    let message = document.getElementById("message");

    if (
      username === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      message.style.color = "red";
      message.textContent = "لطفاً تمام فیلدها را پر کنید.";
      return;
    }

    if (password.length < 6) {
      message.style.color = "red";
      message.textContent = "رمز عبور باید حداقل 6 کاراکتر باشد.";
      return;
    }

    message.style.color = "green";
    message.textContent = "ثبت نام با موفقیت انجام شد!";
  });
