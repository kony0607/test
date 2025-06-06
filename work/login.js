var showPasswordButton = document.getElementById("showPasswordButton");
showPasswordButton.addEventListener("click", togglePasswordVisibility);

function togglePasswordVisibility() {
  var passwordInput = document.getElementById("passwordInput");
  if (passwordInput.type == "password") {
    passwordInput.type = "text";
    showPasswordButton.textContent = "非表示";
  } else {
    passwordInput.type = "password";
    showPasswordButton.textContent = "表示";
  }
}

//指定された画面のみ表示、他を非表示にする
// function showScreen(screenId) {
//   const screens = document.querySelectorAll('.screen');
//   screens.forEach(screen => screen.style.display = 'none');

//   const target = document.getElementById(screenId);
//   if (target) target.style.display = 'block';
// }

const Login = document.getElementById('logindesu')
Login.addEventListener('click', () => {
  console.log('login')
  location.href = 'main.html';
})
