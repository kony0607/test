var required_sub_sum //必修
var select_sub_sum //選択
var general_sub_sum //教養

const GeneralSubs = document.getElementsByName('kyou')//教養
const RequiredSubs = document.getElementsByName('senhitu') //専門必修
const SelectSubs = document.getElementsByName("sensen") //専門選択
const Grade = document.getElementById('grade')



const nextBottun = document.getElementById('next')
nextBottun.addEventListener('click', () => {
    for(var i = 0; i < GeneralSubs.length; i++) {
        if (GeneralSubs[i].checed) {
            general_sub_sum += GeneralSubs[i].value
        }
    }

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