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


const loginButton = document.getElementById('logindesu');
loginButton.addEventListener('click', () => {
  const courseSelect = document.getElementById('tinou-select');
  const courseValue = courseSelect ? courseSelect.value : '0';

  location.href = `main.html?course=${courseValue}`;
});

