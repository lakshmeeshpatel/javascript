let subscribe = document.getElementById("subscription");
let rupay = document.getElementById("rupay");
let visa = document.getElementById("visa");
let mastercard = document.getElementById("mastercard");
let result1  = document.getElementById("result1");
let result2 =  document.getElementById("result2");
let submit = document.getElementById("submit");










submit.onclick = function() {

    if (subscribe.checked) {
    result1.textContent = `You have subscribed`
    }
    else {
            result1.textContent = `You have not subscribed`

    }

    if (visa.checked) {
                    result2.textContent = `You have slelcted visa`

        
    }
    else if(rupay.checked){
                    result2.textContent = `You have chosen rupay `

    }

    else if (mastercard.checked) {
                    result2.textContent = `You have chosen mastercard`

    }
    else {
                    result2.textContent = `You have not opted a payment scheme`

    }



}