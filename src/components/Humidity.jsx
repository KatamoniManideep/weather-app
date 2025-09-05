import { useContext,useState } from "react"
import { weatherContextObj } from "../Contexts/WeatherContext"
export default function Humidity() {

    const weather=useContext(weatherContextObj)

  return (
    <div className="w-36 h-24 border-4 rounded-md border-black text-center flex">
    {weather && weather.main ? (
      <p className="my-auto mx-auto text-3xl">{weather.main.humidity}%</p>
    ) : (
      <p>Loading...</p>
    )}
  </div>
  )
}
