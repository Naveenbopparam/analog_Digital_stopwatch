
function showDigitalClock(){
    document.getElementById("digitalClock").classList.remove("hidden");
    document.getElementById("analogClock").classList.add("hidden");
    document.getElementById("stopwatch").classList.add("hidden");
}

function showAnalogClock(){
    document.getElementById("digitalClock").classList.add("hidden");
    document.getElementById("analogClock").classList.remove("hidden");
    document.getElementById("stopwatch").classList.add("hidden");
}

function showStopwatch(){
    document.getElementById("digitalClock").classList.add("hidden");
    document.getElementById("analogClock").classList.add("hidden");
    document.getElementById("stopwatch").classList.remove("hidden");
}


setInterval(()=>{
    let now = new Date();
    document.getElementById("digitalTime").textContent = now.toLocaleTimeString();
},1000);

setInterval(()=>{
    let now = new Date();
    let hrs = now.getHours()%12;
    let mins = now.getMinutes();
    let secs = now.getSeconds();

    document.getElementById("hourHand").style.transform = `translateX(-50%) rotate(${hrs*30 + mins/2}deg)`;
    document.getElementById("minuteHand").style.transform = `translateX(-50%) rotate(${mins*6}deg)`;
    document.getElementById("secondHand").style.transform = `translateX(-50%) rotate(${secs*6}deg)`;
},1000);
