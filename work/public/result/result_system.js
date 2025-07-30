document.addEventListener("DOMContentLoaded", () => {
  //クエリパラメータを取得
  const params = new URLSearchParams(window.location.search);

  const course = parseInt(params.get('course'), 10) || 0;
  // const course = params.get('course');
  const general = parseInt(params.get('general'), 10) || 0;
  const required = parseInt(params.get('required'), 10) || 0;
  const select = parseInt(params.get('select'), 10) || 0;

  console.log("受け取ったコース:", course);

  const radios = document.querySelectorAll('input[name="mode_change"]');
  const graduationTable = document.getElementById('graduation-table');
  const laboTable = document.getElementById('labo-table');

  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      graduationTable.classList.add("hidden");
      laboTable.classList.add("hidden");

      if (radio.value === "graduation") {
        graduationTable.classList.remove("hidden");
      } else if (radio.value === "labo") {
        laboTable.classList.remove("hidden");
      }
    });
  });


  // const general = parseInt(localStorage.getItem('general_sub_sum')) || 0;
  // const required = parseInt(localStorage.getItem('required_sub_sum')) || 0;
  // const select = parseInt(localStorage.getItem('select_sub_sum')) || 0;

  let GENERAL_MAX = 0;
  let GRADUATION_REQUIRED_MAX = 0;
  let GRADUATION_SELECT_MAX = 0;
  let LABO_REQUIRED_MAX = 0;
  let LABO_SELECT_MAX = 0;
  let GRADUATION_SUM_MAX = 0;
  let LABO_SUM_MAX = 0;

  if(course === 8){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 67;
    GRADUATION_SELECT_MAX = 29;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 7){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 64;
    GRADUATION_SELECT_MAX = 32;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 6){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 66;
    GRADUATION_SELECT_MAX = 30;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 5){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 65;
    GRADUATION_SELECT_MAX = 31;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 4){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 67;
    GRADUATION_SELECT_MAX = 29;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 3){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 62;
    GRADUATION_SELECT_MAX = 34;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 2){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 60;
    GRADUATION_SELECT_MAX = 36;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  } else if(course === 1){
    GENERAL_MAX = 31;
    GRADUATION_REQUIRED_MAX = 64;
    GRADUATION_SELECT_MAX = 32;
    LABO_REQUIRED_MAX = 49;
    LABO_SELECT_MAX = 16;
    GRADUATION_SUM_MAX = 127;
    LABO_SUM_MAX = 96;
  }

  var sum = Number(general) + Number(required) + Number(select);

  // 卒業要件表示
  document.getElementById("graduation-sum-value").textContent = `${sum}/${GRADUATION_SUM_MAX}単位`;
  document.getElementById("graduation-diff-value").textContent = `${GRADUATION_SUM_MAX - sum}`;
  document.getElementById("graduation-general-value").textContent = `${general}/${GENERAL_MAX}単位`;
  document.getElementById("graduation-required-value").textContent = `${required}/${GRADUATION_REQUIRED_MAX}単位`;
  document.getElementById("graduation-select-value").textContent = `${select}/${GRADUATION_SELECT_MAX}単位`;

  // 研究室配属要件表示
  document.getElementById("labo-sum-value").textContent = `${sum}/${LABO_SUM_MAX}単位`;
  document.getElementById("labo-diff-value").textContent = `${LABO_SUM_MAX - sum}`;
  document.getElementById("labo-general-value").textContent = `${general}/${GENERAL_MAX}単位`;
  document.getElementById("labo-required-value").textContent = `${required}/${LABO_REQUIRED_MAX}単位`;
  document.getElementById("labo-select-value").textContent = `${select}/${LABO_SELECT_MAX}単位`;
});
