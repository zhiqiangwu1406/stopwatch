
const startButtonTag = document.getElementsByClassName("startTag")[0]
const pauseButtonTag = document.getElementsByClassName("pauseTag")[0]
const continueButtonTag = document.getElementsByClassName("continueTag")[0]
const resetButtonTag = document.getElementsByClassName("resetTag")[0]
let stopWatch = document.getElementsByClassName("stopWatch")[0];
let seconds = 0, minutes = 0, hours = 0;

const stopWatchFunc = () => {
    seconds += 1;
    if (seconds === 60) {
        minutes += 1;
        seconds = 0;
    }
    if (minutes === 60) {
        hours += 1;
        minutes = 0;
    }
    let secondStr, minuteStr, hourStr;

    secondStr = seconds < 10 ? "0" + seconds.toString() : seconds;
    minuteStr = minutes < 10 ? "0" + minutes.toString() : minutes;
    hourStr = hours < 10 ? "0" + hours.toString() : hours;
    stopWatch.textContent = hourStr + ":" + minuteStr + ":" + secondStr;

}

let intervalID;
//reset previous interval id and start again
startButtonTag.addEventListener("click", () => {
    clearInterval(intervalID);
    intervalID = setInterval(stopWatchFunc, 1000);
    startButtonTag.disabled = true;
});


//pause the stopwatch
pauseButtonTag.addEventListener("click", () => {
    clearInterval(intervalID);
})


//continue the stopwatch
continueButtonTag.addEventListener("click", () => {
    if (hours == 0 && minutes == 0 && seconds == 0){
        return;
    }
    intervalID = setInterval(stopWatchFunc,1000);
})


//clear interval id and reset to initial stage
resetButtonTag.addEventListener("click", () => {
    clearInterval(intervalID);
    seconds = 0, minutes = 0, hours = 0, ms=0;
    stopWatch.textContent = "00:00:00";
    startButtonTag.disabled = false;
})

