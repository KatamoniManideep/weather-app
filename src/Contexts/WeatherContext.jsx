import { createContext,useState,useEffect } from "react"
export const weatherContextObj=createContext()

export default function WeatherContext({children}) {

    const [weather,setWeather]=useState([])
    const API_KEY='2f62964dd6e88680c3e5919cc0c88dd7';
    const city='Hyderabad'
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
     useEffect(() => {
          fetch(url)
          .then(res=>res.json())
          .then(data=>{setWeather(data)})
          .catch(err=>{console.log(err)})
        }, [])

  return (
    <>
      <weatherContextObj.Provider value={weather}>
        {children}
    </weatherContextObj.Provider> 
        
    </>
  )
}
