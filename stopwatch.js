let startTime=0, elapsedTime=0, timerInterval;

function timeToString(time){
    let ms=time%1000;
    time=(time-ms)/1000;
    let secs=time%60;
    time=(time-secs)/60;
    let mins=time%60;
    let hrs=(time-mins)/60;
    return (hrs<10?"0"+hrs:hrs)+":"+
           (mins<10?"0"+mins:mins)+":"+
           (secs<10?"0"+secs:secs)+"."+
           (ms<100?"0":"")+(ms<10?"0":"")+ms;
}

function start(){
    if(!timerInterval){
        startTime = Date.now()-elapsedTime;
        timerInterval = setInterval(()=>{
            elapsedTime = Date.now()-startTime;
            document.getElementById("display").textContent=timeToString(elapsedTime);
        },1);
    }
}

function pause(){
    clearInterval(timerInterval);
    timerInterval=null;
}

function reset(){
    clearInterval(timerInterval);
    timerInterval=null;
    elapsedTime=0;
    document.getElementById("display").textContent="00:00:00.000";
    document.getElementById("laps").innerHTML="";
}

function lap(){
    if(elapsedTime===0) return;
    let li = document.createElement("li");
    li.textContent="Lap: "+timeToString(elapsedTime);
    document.getElementById("laps").appendChild(li);
}
