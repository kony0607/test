document.addEventListener('DOMContentLoaded', function(event) {

  const targetElement = document.getElementById('passwordInput');
  const triggerElement = document.getElementById('inputCheckbox');

  triggerElement.addEventListener('change', function(event) {
    if ( this.checked ) {
      targetElement.setAttribute('type', 'text');
    } else {
      targetElement.setAttribute('type', 'password');
    }
  }, false);

}, false);


<<<<<<< HEAD
// 指定された画面のみ表示、他を非表示にする
function showScreen(screenId) {
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => screen.style.display = 'none');

  const target = document.getElementById(screenId);
  if (target) target.style.display = 'block';
}

const Login = document.getElementById('logindesu')
Login.addEventListener('click', () => { //クリックされたら
  console.log('login')
  const value = "?/";
  location.href = 'main.html'+ value;
})
=======
const loginButton = document.getElementById('logindesu');
loginButton.addEventListener('click', () => {
  const courseSelect = document.getElementById('tinou-select');
  const courseValue = courseSelect ? courseSelect.value : '0';
>>>>>>> origin/master

  location.href = `main.html?course=${courseValue}`;
});

