

   import {useEffect, useState} from "react";

  function Climet(){

   let [climet,SetClimet]=useState({});
   let [city,setCity]=useState("Mumbai");


       useEffect(()=>{
         fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=ab4d153fb4075e35cd343b8d1dd6d502`)
        .then((res)=>res.json())
        .then((data)=>{
            console.log(data)
          SetClimet(data);

        })
        .catch((err)=>{
            console.log(err);
        })
       },[city])

       function readValue(value){
           setCity(value);

       }



   return(
       <div className="wether-container">
           <input className="city"placeholder="City Name" onChange={(event)=>{
               readValue(event.target.value);
           }}/>
           {/* <button className="btn">Get Weather</button> */}
           <h1>{city}</h1>
           <h2>Temp- {(climet.main?.temp-273.15).toFixed(2)}<sup>0</sup></h2>
           <h2>Feels Like- {(climet.main?.feels_like-273.15).toFixed(2)}<sup>0</sup></h2>
           <h2>Humidity- {climet.main?.humidity}</h2>
           <h2>Pressure- {climet.main?.pressure}</h2>

       </div>


   )




  }
  export default Climet;