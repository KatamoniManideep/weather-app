import { useContext,useState } from "react"
import { weatherContextObj } from "../Contexts/WeatherContext"

export default function Weather() {

    const weather=useContext(weatherContextObj);
   if (!weather || !weather.main || !weather.weather) return <p>Loading...</p>;

  const c = weather.weather[0].main; 
  const url = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="flex flex-col w-36 h-36 border-4 rounded-lg border-black justify-center items-center">
        <img src={url} alt={weather.weather[0].description} />
        <h4 className="font-semibold">{c}</h4>
    </div>
  )
}
