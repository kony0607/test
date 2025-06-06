var sum;    //メイン画面から出力されるインターフェース
var education;    //メイン画面から出力されるインターフェース
var essential;    //メイン画面から出力されるインターフェース
var select;    //メイン画面から出力されるインターフェース

function culc(sum, education, essential, select){
    var sum_max = 127;      //合計単位数の必要要件
    var education_max = 31;     //教養単位数の必要要件
    var essential_max = 66;     //必修単位数の必要要件
    var select_max = 30;        //選択単位数の必要要件

    //コースが増えたら、必要要件の変数を配列にし、条件分岐を行う

    var shortage_sum = sum_max - sum;       //合計の不足単位
    var shortage_education = education_max - education;     //教養の不足単位
    var shortage_essential = essential_max - essential;     //必修の不足単位
    var shortage_select = select_max - select;      //選択の不足単位
}


// const radios = document.querySelectorAll('input[name="mode_change"]');
// const output = document.getElementById('output');

// function mode_change(){
//     radios.forEach(radio => {
//         radio.addEventListener('change', () =>{
//             if(radio.checked){
//                 if(radio.value === "guraduation"){
//                     output.textContent = "a";
//                 }else if(radio.value === "labo"){
//                     output.textContent = "b";
//                 }
//             }
//         });
//     });
// }

document.addEventListener("DOMContentLoaded", () => {
    const radios = document.querySelectorAll('input[name="mode_change"]');
    const output = document.getElementById('output');

    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                if (radio.value === "guraduation") {
                    output.textContent = "卒業要件が選択されました。";
                } else if (radio.value === "labo") {
                    output.textContent = "研究室配属要件が選択されました。";
                }
            }
        });
    });
});
