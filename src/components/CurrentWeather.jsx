
import './CurrentWeather.css';
import '../App.css'

import { format, parse } from 'date-fns';
// import { useState, useEffect } from 'react';
// import SearchBar from './components/SearchBar'; 

const getDayAndHHMM = (rawdate) =>{
    const date = parse(rawdate, 'yyyy-MM-dd HH:mm', new Date());
    return format(date, 'EEEE, h:mm a');
};

const getWindDescription = (value) =>{
    if(value < 10){
        return 'Calm';
    }  if(value < 20){
        return 'A little breeze';
    } if(value < 30){
        return 'Windy';
    } else {
        return 'Very Windy';
    }
};

const getHumidityDescription = (humidity) =>{
    if(humidity < 30){
        return 'Dry';  
    }  if(humidity < 60){
        return 'Comfortable';
    } if(humidity < 80){
        return 'Humidity';
    } return 'Sticky';
};
const getUVDescription = (uv) =>{
    if(uv < 3){
        return 'Low UV Index';
    } else if(uv < 6){
        return 'Moderate UV Index';
    } else if(uv < 8){
        return 'High UV Index';
    } else if(uv < 10){
        return 'Very High UV Index';
    } else {
        return 'Extreme UV Index';
    }
};


const CurrentWeather = ({data, location}) => {
 const {localtime,name} = location;
 const{temp_c, condition, feelslike_c, maxtemp_c, mintemp_c,
    wind_kph, humidity, uv} = data;

 return(
  <div className="current-weather">
    <div className="card left-card">
        <div className="top">
                <h2>{name}</h2>
            <h1 className='temp'>
            {Math.round(temp_c)}°
            </h1>
            
            
            <p>
                ⬆{Math.round(maxtemp_c)}°/
                ⬇ {Math.round(mintemp_c)}°</p>
            <p>Feels like: 
            {Math.round(feelslike_c)}°</p>
            <p>{getDayAndHHMM(localtime)}</p>
        </div>
        <div className="condition">
            <img src={condition.icon} alt={condition.text} />
            <h2 className="condition-text">{condition.text}</h2>
        </div>
        
    </div>
    <div className="card right-card">
         <div className="detail-item">
            <span className="detail-label"> 🌬️Wind:</span>
            <span className="detail-value">{wind_kph} km/h<br />
            <small>{getWindDescription(wind_kph)}</small></span>
         </div>
         <div className="detail-item">
            <span className="detail-label"> 💧 Humidity:</span>
            <span className="detail-value">{humidity}% <br />
            <small>{getHumidityDescription(humidity)}</small></span>
         </div>
         <div className="detail-item">
            <span className="detail-label">☀️UV Index:</span>
            <span className="detail-value">{uv} <br />
            <small>{getUVDescription(uv)}</small></span>
         </div>
    </div>

    
  </div>
 )
}
export default CurrentWeather;