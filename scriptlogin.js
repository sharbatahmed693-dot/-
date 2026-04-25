

// function login() {
//     let username = document.getElementById("username").value;
//     let password = document.getElementById("password").value;
//     var message = document.getElementById("message");

//     let correctUsername =["sharbat" , "ahmed" , "mohamed" ];
//     let correctPassword ="1999";

//     if (correctUsername.includes(username) && password === correctPassword){
//         message.style.color ="green";
//         message.innerHTML ="تم تسجيل الدخول بنجاح";
//     }else{
//         message.style.color ="red";
//         message.innerHTML = "اسم المستخدم وكلمة المرور غير صحيحة";
//     }
// }

let count = 0;
let sec = 0;
let min = 0;
let hr = 0;
let timer = null;

function startTimer() {
    if (timer !== null) return; 

    timer = setInterval(() => {
        count++;

        if (count > 99) {  
            sec++;
            count = 0;
        }

        if (sec > 59) {
            min++;
            sec = 0;
        }

        if (min > 59) {
            hr++;
            min = 0;
        }

        document.getElementById("time").innerText =
            hr + " : " + min + " : " + sec + " : " + count;

    }, 100);
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    stopTimer();
    count = sec = min = hr = 0;
    document.getElementById("time").innerText = "00 : 00 : 00 : 00";
}



