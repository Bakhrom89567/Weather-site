import './HourlyForecast.css';
import { parse, format } from 'date-fns';



const HourlyForecast = ({data}) => {
return (
<div className="hourly-container card">
     {data.map((hour, index) => {
    const nowHour = new Date().getHours();
    const hourTime = new Date(hour.time).getHours();
    const isNow = nowHour === hourTime;
        return (    
            <div key={index} className={`hour-card ${isNow ? "now" : ""}`}>
                    {isNow && <div className="now-label">Now</div>}
                <div className='hour-time'>
                    {format(parse(hour.time, 'yyyy-MM-dd HH:mm', new Date()),'h a')}
                </div>
                <img src={hour.condition?.icon} 
                alt={hour.condition?.text} 
                className='hour-icon'/>
                <div className="hour-temp">{Math.round(hour.temp_c)}°</div>
                 
                 <div className="hour-rain">💧{hour.chance_of_rain}%</div>
            </div>
        )
})}
    
</div>
    );
};
export default HourlyForecast;