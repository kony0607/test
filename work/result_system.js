document.addEventListener("DOMContentLoaded", () => {
  //クエリパラメータを取得
  const query = location.search 
  var value = query.split('/');

  const course = parseInt(value[1], 10) || 0;
  const general = parseInt(value[2], 10) || 0;
  const required = parseInt(value[3], 10) || 0;
  const select = parseInt(value[4], 10) || 0;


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

  if(course == 6){
   GENERAL_MAX = 31;
   GRADUATION_REQUIRED_MAX = 66;
   GRADUATION_SELECT_MAX = 30;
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
