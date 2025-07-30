document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const courseValue = params.get('course') || '0';
  const general_sub_sum = params.get('general') || '0';
  const required_sub_sum = params.get('required') || '0';
  const select_sub_sum = params.get('select') || '0';

  console.log('受け取ったコース:', courseValue);
  console.log('一般単位合計:', general_sub_sum);
  console.log('必修単位合計:', required_sub_sum);
  console.log('選択単位合計:', select_sub_sum);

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

  const ess_first = document.getElementById("ess_first");
  const ess_second = document.getElementById("ess_second");
  const ess_third = document.getElementById("ess_third");
  const ess_forth = document.getElementById("ess_forth");

  const sel_first = document.getElementById("sel_first");
  const sel_second = document.getElementById("sel_second");
  const sel_third = document.getElementById("sel_third");
  const sel_forth = document.getElementById("sel_forth");

  function updateDisplay() {
    const senmonChecked = chkSenmon.checked;
    const kyoyouChecked = chkKyoyou.checked;
    const hisyuChecked = chkHisyu.checked;
    const sentakuChecked = chkSentaku.checked;
    const oneChecked = chkOne.checked;
    const twoChecked = chkTwo.checked;
    const threeChecked = chkThree.checked;
    const fourChecked = chkFour.checked;

    if(!senmonChecked && kyoyouChecked) { //専門が未チェック、教養がチェック
      specialised.style.display = "none";
      education.style.display = "block";

    }else if(senmonChecked && !kyoyouChecked) { //専門がチェック、教養が未チェック
      specialised.style.display = "block";
      education.style.display = "none";

      if(hisyuChecked && !sentakuChecked) { //必修チェック、選択未チェック
        essential.style.display = "block";
        select.style.display = "none";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";

          if(oneChecked)ess_first.style.display = "block";
          if(twoChecked)ess_second.style.display = "block";
          if(threeChecked)ess_third.style.display = "block";
          if(fourChecked)ess_forth.style.display = "block";

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
        }

      }else if(!hisyuChecked && sentakuChecked) { //必修未チェック、選択チェック
        essential.style.display = "none";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";
          if(oneChecked)sel_first.style.display = "block";
          if(twoChecked)sel_second.style.display = "block";
          if(threeChecked)sel_third.style.display = "block";
          if(fourChecked)sel_forth.style.display = "block";

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }

      }else if((hisyuChecked && sentakuChecked) || (!hisyuChecked && !sentakuChecked)) { //両方チェックか両方未チェック
        essential.style.display = "block";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";

          if(oneChecked){
            ess_first.style.display = "block";
            sel_first.style.display = "block";
          }
          if(twoChecked){
            ess_second.style.display = "block";
            sel_second.style.display = "block";
          }
          if(threeChecked){
            ess_third.style.display = "block";
            sel_third.style.display = "block";
          }
          if(fourChecked){
            ess_forth.style.display = "block";
            sel_forth.style.display = "block";
          }

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }
      }

    }else if(senmonChecked && kyoyouChecked){ //専門、教養が未チェック
      // 両方チェック or どちらも未チェック時：全表示
      specialised.style.display = "block";
      education.style.display = "block";

      if(hisyuChecked && !sentakuChecked) { //必修チェック、選択未チェック
        essential.style.display = "block";
        select.style.display = "none";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";

          if(oneChecked)ess_first.style.display = "block";
          if(twoChecked)ess_second.style.display = "block";
          if(threeChecked) ess_third.style.display = "block";
          if(fourChecked)ess_forth.style.display = "block";

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
        }

      }else if(!hisyuChecked && sentakuChecked) { //必修未チェック、選択チェック
        essential.style.display = "none";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";

          if(oneChecked)sel_first.style.display = "block";
          if(twoChecked)sel_second.style.display = "block";
          if(threeChecked)sel_third.style.display = "block";
          if(fourChecked)sel_forth.style.display = "block";

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }

      }else if((hisyuChecked && sentakuChecked) || (!hisyuChecked && !sentakuChecked)) { //両方チェックか両方未チェック
        essential.style.display = "block";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";

          if(oneChecked){
          ess_first.style.display = "block";
          sel_first.style.display = "block";
          }
          if(twoChecked){
          ess_second.style.display = "block";
          sel_second.style.display = "block";
          }
          if(threeChecked){
          ess_third.style.display = "block";
          sel_third.style.display = "block";
          }
          if(fourChecked){
          ess_forth.style.display = "block";
          sel_forth.style.display = "block";
          }

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }
      }

    }else if(!senmonChecked && !kyoyouChecked) { //専門、教養が未チェック
      specialised.style.display = "block";
      education.style.display = "block";

      if(hisyuChecked && !sentakuChecked) { //必修チェック、選択未チェック
        education.style.display = "none";
        essential.style.display = "block";
        select.style.display = "none";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";

          if(oneChecked)ess_first.style.display = "block";
          if(twoChecked)ess_second.style.display = "block";
          if(threeChecked)ess_third.style.display = "block";
          if(fourChecked)ess_forth.style.display = "block";

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
        }

      }else if(!hisyuChecked && sentakuChecked) { //必修未チェック、選択チェック
        education.style.display = "none";
        essential.style.display = "none";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";

          if(oneChecked)sel_first.style.display = "block";
          if(twoChecked)sel_second.style.display = "block";
          if(threeChecked)sel_third.style.display = "block";
          if(fourChecked)sel_forth.style.display = "block";

        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }

      }else if(hisyuChecked && sentakuChecked) { //両方チェック
        education.style.display = "none";
        essential.style.display = "block";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";

          if(oneChecked){
            ess_first.style.display = "block";
            sel_first.style.display = "block";
          }
          if(twoChecked){
            ess_second.style.display = "block";
            sel_second.style.display = "block";
          }
          if(threeChecked){
            ess_third.style.display = "block";
            sel_third.style.display = "block";
          }
          if(fourChecked){
            ess_forth.style.display = "block";
            sel_forth.style.display = "block";
          }
        }else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }

      }else if(!hisyuChecked && !sentakuChecked){ //両方未チェック
        education.style.display = "block";
        essential.style.display = "block";
        select.style.display = "block";

        if(oneChecked || twoChecked || threeChecked || fourChecked){
          education.style.display = "none";
          ess_first.style.display = "none";
          ess_second.style.display = "none";
          ess_third.style.display = "none";
          ess_forth.style.display = "none";
          sel_first.style.display = "none";
          sel_second.style.display = "none";
          sel_third.style.display = "none";
          sel_forth.style.display = "none";

          if(oneChecked){
          ess_first.style.display = "block";
          sel_first.style.display = "block";
          }
          if(twoChecked){
          ess_second.style.display = "block";
          sel_second.style.display = "block";
          }
          if(threeChecked){
          ess_third.style.display = "block";
          sel_third.style.display = "block";
          }
          if(fourChecked){
          ess_forth.style.display = "block";
          sel_forth.style.display = "block";
          }

        } else if(!oneChecked && !twoChecked && !threeChecked && !fourChecked){
          ess_first.style.display = "block";
          ess_second.style.display = "block";
          ess_third.style.display = "block";
          ess_forth.style.display = "block";
          sel_first.style.display = "block";
          sel_second.style.display = "block";
          sel_third.style.display = "block";
          sel_forth.style.display = "block";
        }
      }
    }
  }

  // チェックボックスの変更でソート切り替え
  chkSenmon.addEventListener("change", updateDisplay);
  chkKyoyou.addEventListener("change", updateDisplay);
  chkHisyu.addEventListener("change", updateDisplay);
  chkSentaku.addEventListener("change", updateDisplay);
  chkOne.addEventListener("change", updateDisplay);
  chkTwo.addEventListener("change", updateDisplay);
  chkThree.addEventListener("change", updateDisplay);
  chkFour.addEventListener("change", updateDisplay);

  // 初期化時にも実行しておくと安全
  updateDisplay();

  nextButton.addEventListener("click", () => {
    // const courseSelect = document.getElementById("a-select");
    // const courseValue = courseSelect ? courseSelect.value : "0";

    //const courseValue=location.search//情報の読み込み

    ////////////////////////////////////////////////////////////////////////////////

    let total = 0;
    const counted = new Set();

    for (let label in checkboxMap) {
      const group = checkboxMap[label];
      if (group.some(cb => cb.checked)) {
        if (!counted.has(label)) {
          counted.add(label);
          const unit = parseInt(group[0].value, 10);
          total += isNaN(unit) ? 0 : unit;
        }
      }
    }

    ////////////////////////////////////////////////////////////////////////////////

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

    // 代わりに初めに取得したcourseValueを使う
    const params = new URLSearchParams(window.location.search);

    // const course_value = params.get('course') || '0';

    const query = `course=${nextButton.value}&general=${general_sub_sum}&required=${required_sub_sum}&select=${select_sub_sum}`;


    location.href = `/result/explain.html?${query}`;
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const searchBox = document.getElementById('search-box');

  if (searchBox) {
    searchBox.addEventListener('input', () => {
      const keyword = searchBox.value.toLowerCase().trim();

      // すべての講義ラベルを取得
      const labels = document.querySelectorAll('label');

      labels.forEach(label => {
        const text = label.textContent.toLowerCase();
        
        if (text.includes(keyword)) {
          label.style.display = 'block';
        }else {
          label.style.display = 'none';
        }
      });
    });
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const checkboxes = document.querySelectorAll("input[type='checkbox']");

  const checkboxMap = {};

  // 講義名でグループ化
  checkboxes.forEach(function (cb) {
    const label = cb.parentElement ? cb.parentElement.textContent.trim() : cb.nextSibling.textContent.trim();
    if (!checkboxMap[label])checkboxMap[label] = [];
    checkboxMap[label].push(cb);
  });

  // 片方選ぶと他は無効化
  for (let label in checkboxMap) {
    const group = checkboxMap[label];

    group.forEach(function (cb) {
      cb.addEventListener("change", function () {
        if (cb.checked) {
        group.forEach(function (other) {
        if (other !== cb) {
        other.disabled = true;
        other.checked = false;
        }
        });
        } else {
          // チェックを外したら他も有効に
          group.forEach(function (other) {
            other.disabled = false;
          });
        }
      });
    });
  }
});

<<<<<<< HEAD
  // 「決定」ボタンの処理（単位合計）
//   document.getElementById("next").addEventListener("click", function () {
//   let total = 0;
//   const counted = new Set();

//   for (let label in checkboxMap) {
//     const group = checkboxMap[label];
//     if (group.some(cb => cb.checked)) {
//       if (!counted.has(label)) {
//         counted.add(label);
//         const unit = parseInt(group[0].value, 10);
//         total += isNaN(unit) ? 0 : unit;
//       }
//     }
//   }

//   // alert("合計単位数: " + total + " 単位");
//   });
});
=======
>>>>>>> refs/remotes/origin/master
