import { use, useEffect, useState } from 'react';
import Prayer from './components/prayer';

function App() {

  const [prayerTimes , setprayerTimes] = useState({})
  const [dateTime , setdateTime ] = useState("")
  const [city , setCity] = useState("Cairo")



  const cities = [
    { name: "القاهرة", value: "Cairo" },
    { name: "الإسكندرية", value: "Alexandria" },
    { name: "الجيزة", value: "Giza" },
    { name: "الأقصر", value: "Luxor" },
    { name: "أسوان", value: "Aswan" },
    { name: "المنصورة", value: "Mansoura" }
  ];

  console.log(city)

  useEffect (()=>
  {
    const fetchPrayerTimes = async() =>{
      try{
        const response = await fetch (`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`)
        const data_prayer = await response.json()

        setprayerTimes(data_prayer.data.timings)
        setdateTime(data_prayer.data.date.gregorian.date)

        console.log(data_prayer.data.date.gregorian.date)

      } catch(error){
        console.error(error)
      }

      };
      fetchPrayerTimes();
  }, [city]);

  const formateTime = (time) =>{
    if (!time){
      return "00:00"
    }
    let [hours , minutes] = time.split(":").map(Number)
    const perd = hours >= 12 ? "PM" : "AM"
    hours = hours % 12 || 12
    return `${minutes < 10 ? "0" + minutes : minutes} : ${hours} ${perd}`
  }
  

  return (
    <section>
      <div className="container">
        <div className="top">

          <div className="city">
            <h3>المدينة</h3>
            <select name='' id='' onChange={(e) => setCity(e.target.value) }>
              {cities.map((city_obj) =>(
                <option key={city_obj.value} value={city_obj.value} >{city_obj.name}</option>

              ))}

            </select>

          </div>

          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
            
          </div>

        </div>

        <Prayer name="الفجر" time={formateTime(prayerTimes.Fajr)} />
        <Prayer name="الظهر" time={formateTime(prayerTimes.Dhuhr)} />
        <Prayer name="العصر" time={formateTime(prayerTimes.Asr)} />
        <Prayer name="المغرب" time={formateTime(prayerTimes.Maghrib)} />
        <Prayer name="العشاء" time={formateTime(prayerTimes.Isha)} />
       
      </div>
    </section>
  )
}

export default App
