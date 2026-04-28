import React, { useState } from 'react'

const StopeWatch = () => {
     const[time,setTime]=useState({hr:0,min:0,sec:0,milli:0})
    const[status,setStatus]=useState();
    let updHr = time.hr;
    let updMin = time.min;
    let updSec = time.sec;
    let updMilli = time.milli;
    const start =()=>{
myFun();
setStatus(setInterval(myFun,10))
    }
    const reset=()=>{
        clearInterval(status);
        
        setTime({hr:0,min:0,sec:0,milli:0})
    }
    const stop=()=>{
clearInterval(status)

    }
    const myFun=()=>{

        if(updMilli===100){
            updMilli=0;
            updSec++
        }
    
    if(updSec===60){
        updSec=0;
        updMin++
    }
    if(updMin===60){
        updMin=0;
        updHr++
    }
    updMilli++;
    return setTime({hr:updHr,min:updMin,sec:updSec,milli:updMilli})
}
  return (
    <div>
        <div className='container'>

<h1>{time.hr+" : "+time.min+" : "+time.sec+" : "+time.milli}</h1>

<div className='button'>
<button className='start' onClick={start}>start</button>
<button className='stop' onClick={stop}>stop</button>
<button className='reset' onClick={reset}>reset</button>

</div>
</div>
    </div>
  )
}

export default StopeWatch