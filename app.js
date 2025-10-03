// let clock = document.getElementById("clock");

// setInterval(() => {
//     var time = new Date()
//     clock.innerText = time.toLocaleTimeString();

// }, 1000);


var gethour = document.getElementById("hour")
var getminute = document.getElementById("minute")
var getsecond = document.getElementById("second")
var getformat = document.getElementById("format")

setInterval(function () {
    var currentTime = new Date();
    var hour = currentTime.getHours()
    var minute = currentTime.getMinutes()
    var second = currentTime.getSeconds()

    let format = hour >= 12 ? "PM" : "AM"

    if (hour == 0) {
        hour = 12

    } else if
        (hour > 12) {
        hour = hour - 12

    }

    hour = (hour < 10) ? "0" + hour : hour;
    minute = (minute < 10) ? "0" + minute : minute;
    second = (second < 10) ? "0" + second : second;

    gethour.innerText = hour
    getminute.innerText = minute
    getsecond.innerText = second
    getformat.innerText = format

}, 1000)

