<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {
  const nextButton = document.getElementById("next");

  nextButton.addEventListener("click", () => {
    var general_sub_sum = 0;
    var required_sub_sum = 0;
    var select_sub_sum = 0;

    const generalChecks = document.querySelectorAll('input[name="kyou"]:checked');
    const requiredChecks = document.querySelectorAll('input[name="senhitu"]:checked');
    const selectChecks = document.querySelectorAll('input[name="sensen"]:checked');
=======
var required_sub_sum //必修
var select_sub_sum //選択
var general_sub_sum //教養

const GeneralSubs = document.getElementsByName('kyou')//教養
const RequiredSubs = document.getElementsByName('senhitu') //専門必修
const SelectSubs = document.getElementsByName("sensen") //専門選択
const Grade = document.getElementById('grade')
>>>>>>> origin/master

    generalChecks.forEach(item => {
      general_sub_sum += parseInt(item.value) || 0;
    });

    requiredChecks.forEach(item => {
      required_sub_sum += parseInt(item.value) || 0;
    });

    selectChecks.forEach(item => {
      select_sub_sum += parseInt(item.value) || 0;
    });

<<<<<<< HEAD
    localStorage.setItem('general_sub_sum', general_sub_sum.toString());
    localStorage.setItem('required_sub_sum', required_sub_sum.toString());
    localStorage.setItem('select_sub_sum', select_sub_sum.toString());

    location.href = "explain.html";
  });
});
=======
    for(var i = 0; i < RequiredSubs.length; i++) {
        if (RequiredSubs[i].checed) {
            required_sub_sum += RequiredSubs[i].value
        }
    }

    for(var i = 0; i < SelectSubs.length; i++) {
        if (SelectSubs[i].checed) {
            select_sub_sum += SelectSubs[i].value
        }
    }

    location.href = ''
})



var checkSubject_ = document.getElementById()
var checkSubject_ = document.getElementById()
>>>>>>> origin/master
