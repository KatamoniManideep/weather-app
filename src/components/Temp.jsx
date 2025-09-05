import { weatherContextObj } from "../Contexts/WeatherContext"
import { useContext, useState,useEffect } from "react"

export default function Temp() {
    const API_KEY='2f62964dd6e88680c3e5919cc0c88dd7';
    const [weather,setWeather]=useState(null)
    const [city,setCity]=useState('Hyderabad')
    const [inputCity,setInputCity]=useState('')
    const [err,setErr]=useState('')
    const [loading,setLoading]=useState(true)

    
     useEffect(() => {
          if(!city) return
          const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
          setLoading(true)
          fetch(url)
          .then(res=>res.json())
          .then(data=>{
            if(data.cod===404){
              setErr('City Not Found!')
              setWeather(null)
            }
            else{
              setErr('')
              setWeather(data)
            }
            setLoading(false)
          })
          .catch(err=>{console.log(err)
            setErr('Something went Wrong')
            setWeather(null)
            setLoading(false)
          })
        }, [city])
    if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-300 to-green-300">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }
  
  function handleSearch(){
    if(inputCity.trim!=="") setCity(inputCity)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 to-green-300 flex justify-center items-center">
      
      <div className="w-80 bg-slate-50 p-6 flex flex-col items-center rounded-xl shadow-2xl gap-3">
          <input type="text" placeholder="Enter city name" className="border-2 border-slate-200 rounded-md px-1 py-1"
            value={inputCity}
            onChange={(e)=> setInputCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button className="px-3 py-1 bg-blue-400 rounded-lg text-white" onClick={handleSearch}>Enter</button>
          {err && <p className="text-red-600">{err}</p>}
          {weather && weather.main && (
            <>
              <p className="font-bold text-lg">{weather.name}, {weather.sys.country}</p>
              {/* <p>{localTime}</p> */}
              <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description} className="w-20 h-20" />
              <p className="text-slate-500">{weather.weather[0].description}</p>
              <p className="font-bold text-2xl">{weather.main.temp}°C</p>
              <h5 className="text-slate-500">Feels like {weather.main.feels_like}°C</h5>
            </>
          )}

         
      </div>
    </div>
  
  )
}
