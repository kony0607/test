var required_sub_sum //必修
var Select_sub_sum //選択
var general_sub_sum //教養
var specialized_sub_sum //専門科目数


const GeneralSubs = document.getElementsByName()//教養
const SpecializedSubs = document.getElementsByName() //専門
const Grade = document.getElementById('grade')



const nextBottun = document.getElementById('next')
nextBottun.addEventListener('click', () => {
    for(var i = 0; i < GeneralSubs.length; i++) {
        if (GeneralSubs[i].checed) {
            general_sub_sum += GeneralSubs[i].value
        }
    }

    for(var i = 0; i < GeneralSubs.length; i++) {
        if (SpecializedSubs[i].checed) {
            
        }
    }

    // location.href = ''
})



var checkSubject_ = document.getElementById()
var checkSubject_ = document.getElementById()