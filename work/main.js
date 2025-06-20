document.addEventListener("DOMContentLoaded", () => {
  const nextButton = document.getElementById("next");

  nextButton.addEventListener("click", () => {
    var general_sub_sum = 0;
    var required_sub_sum = 0;
    var select_sub_sum = 0;

    const generalChecks = document.querySelectorAll('input[name="kyou"]:checked');
    const requiredChecks = document.querySelectorAll('input[name="senhitu"]:checked');
    const selectChecks = document.querySelectorAll('input[name="sensen"]:checked');

    generalChecks.forEach(item => {
      general_sub_sum += parseInt(item.value) || 0;
    });

    requiredChecks.forEach(item => {
      required_sub_sum += parseInt(item.value) || 0;
    });

    selectChecks.forEach(item => {
      select_sub_sum += parseInt(item.value) || 0;
    });

    // localStorage.setItem('general_sub_sum', general_sub_sum.toString());
    // localStorage.setItem('required_sub_sum', required_sub_sum.toString());
    // localStorage.setItem('select_sub_sum', select_sub_sum.toString());

    // var query = "?general_num=" + general_sub_sum + "&required_num=" + required_sub_sum + "&select_num=" + select_sub_sum
    var query = "?/" + general_sub_sum + "/" + required_sub_sum + "/" + select_sub_sum
    location.href = "explain.html" + query;
  });
});

// const grade = document.getElementById()
