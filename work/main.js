document.addEventListener("DOMContentLoaded", () => {
  const nextButton = document.getElementById("next");

  const chkSenmon = document.getElementById("chk-senmon");
  const chkKyoyou = document.getElementById("chk-kyoyou");

  const chkHisyu = document.getElementById("chk-hisyu");
  const chkSentaku = document.getElementById("chk-sentaku");

  const chkOne = document.getElementById("chk-one");
  const chkTwo = document.getElementById("chk-two");
  const chkThree = document.getElementById("chk-three");
  const chkFour = document.getElementById("chk-four");

  const education = document.getElementById("education");
  const specialised = document.getElementById("specialised");

  const essential = document.getElementById("essential");
  const select = document.getElementById("select");

  const first = document.getElementById("first");
  const second = document.getElementById("second");
  const third = document.getElementById("third");
  const forth = document.getElementById("forth");

  function updateDisplay() {
    const senmonChecked = chkSenmon.checked;
    const kyoyouChecked = chkKyoyou.checked;
    const hisyuChecked = chkHisyu.checked;
    const sentakuChecked = chkSentaku.checked;
    const oneChecked = chkOne.checked;
    const twoChecked = chkTwo.checked;
    const threeChecked = chkThree.checked;
    const fourChecked = chkFour.checked;

    if (senmonChecked && !kyoyouChecked) {
      specialised.style.display = "block";
      education.style.display = "none";
    } else if (!senmonChecked && kyoyouChecked) {
      specialised.style.display = "none";
      education.style.display = "block";
    } else {
      // 両方チェック or どちらも未チェック時：全表示
      specialised.style.display = "block";
      education.style.display = "block";
    }
  }

  // チェックボックスの変更でソート切り替え
  chkSenmon.addEventListener("change", updateDisplay);
  chkKyoyou.addEventListener("change", updateDisplay);

  // 初期化時にも実行しておくと安全
  updateDisplay();

  nextButton.addEventListener("click", () => {
    let general_sub_sum = 0;
    let required_sub_sum = 0;
    let select_sub_sum = 0;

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

    const query = "?/" + general_sub_sum + "/" + required_sub_sum + "/" + select_sub_sum;
    location.href = "explain.html" + query;
  });
});
