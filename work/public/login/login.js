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


// const loginButton = document.getElementById('logindesu');
// loginButton.addEventListener('click', (e) => {
//    e.preventDefault();  // フォームのsubmitを防止

//    const selectElement = document.getElementById('tinou-select');
//    const selectedValue = selectElement.value|| '0'; 

//      console.log("選択されたコース:", selectedValue);
//   // location.href = `main.html?course=${courseValue}`;
//    location.href = `main.html?course=${encodeURIComponent(selectedValue)}`;

// });

