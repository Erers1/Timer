let time = document.getElementById(`clock_display`).textContent;
time = time.split(`:`).map((element)=>{return Number(element)});
let timer;
let isRunning = false;
display(time);

const startbtn = document.getElementById(`Start`);
const resetbtn = document.getElementById(`Reset`);
const stopbtn = document.getElementById(`Stop`);
const setTimebtn = document.getElementById(`Set`);
const submit = document.getElementById(`Submit`);

startbtn.addEventListener(`click`, ()=>{
    isRunning = true;
    console.log(time);
    if(isRunning){
        timer = setInterval(()=>countdown(time), 1000);
    }
})
stopbtn.addEventListener(`click`, ()=>{
    isRunning = false;
    clearInterval(timer);
})
resetbtn.addEventListener(`click`, ()=>{
    isRunning = false;
    time = `00:00:00`;
    display(time.split(`:`).map((element)=>{return Number(element)}));
})
setTimebtn.addEventListener(`click`, ()=>{
    document.getElementById(`setTime`).removeAttribute(`hidden`);
    document.getElementById(`Submit`).removeAttribute(`hidden`);
})
submit.addEventListener(`click`, ()=>{
    if(!isValid){
        window.alert(`Format of time is: hh:mm:ss`);
    }
    else{
        time = document.getElementById(`setTime`).value;
        time = time.split(`:`).map((element)=>{return Number(element)});
        display(time);
        document.getElementById(`setTime`).setAttribute(`hidden`, ``);
        document.getElementById(`Submit`).setAttribute(`hidden`, ``);
    }
})

function display(time){
    let hour = time[0]<10?`0${time[0]}`:`${time[0]}`;
    let minute = time[1]<10?`0${time[1]}`:`${time[1]}`;
    let second = time[2]<10?`0${time[2]}`:`${time[2]}`;
    document.getElementById(`clock_display`).textContent = `${hour}:${minute}:${second}`
}

function isValid(){
    let regex = `/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/`;
    return regex.test(time);
}

function toNumber(element){
    return Number(element);
}

function countdown(time){
    let hour = time[0];
    let minute = time[1];
    let second = time[2];

    if(second>=1){
        time[2]--;
        display(time);
    }
    else{
        if(minute>=1){
            time[1]--;
            time[2] = 60;
            display(time);
        }
        else{
            if(hour>=1){
                time[0]--;
                time[1] = 60;
                display(time);
            }
        }
    }
}
const regex = `/^(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d$/`;
let bool = regex.test(time);
console.log(bool);