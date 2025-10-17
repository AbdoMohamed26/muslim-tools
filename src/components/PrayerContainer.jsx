import { useEffect, useState } from "react";
import Prayer from "./Prayer";

function PrayerContainer() {
  const [prayerTimes, setPrayerTimes] = useState({});
  const [dateTime, setDateTime] = useState("");
  const [city, setCity] = useState("Cairo");

  const cities = [
    { name: "القاهرة", value: "Cairo" },
    { name: "الإسكندرية", value: "Alexandria" },
    { name: "الجيزة", value: "Giza" },
    { name: "الأقصر", value: "Luxor" },
    { name: "أسوان", value: "Aswan" },
    { name: "المنصورة", value: "Mansoura" },
  ];

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`
        );
        const data = await response.json();

        setPrayerTimes(data.data.timings);
        setDateTime(data.data.date.gregorian.date);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPrayerTimes();
  }, [city]);

  const formatTime = (time) => {
    if (!time) return "00:00";
    // Some APIs append timezone or extra text (e.g. "05:30 (EET)").
    // Take the first token before any space to get the HH:MM portion.
    const cleaned = String(time).split(" ")[0];
    const parts = cleaned.split(":");
    if (parts.length < 2) return time;
    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);
    if (Number.isNaN(hours) || Number.isNaN(minutes)) return time;
    const period = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
  };

  return (
    <section>
      <div className="container">
        <div className="top">
          <div className="city">
            <h3>المدينة</h3>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {cities.map((cityObj) => (
                <option key={cityObj.value} value={cityObj.value}>
                  {cityObj.name}
                </option>
              ))}
            </select>
          </div>

          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>

        {/* الصلوات */}
        <Prayer name="الفجر" time={formatTime(prayerTimes.Fajr)} />
        <Prayer name="الظهر" time={formatTime(prayerTimes.Dhuhr)} />
        <Prayer name="العصر" time={formatTime(prayerTimes.Asr)} />
        <Prayer name="المغرب" time={formatTime(prayerTimes.Maghrib)} />
        <Prayer name="العشاء" time={formatTime(prayerTimes.Isha)} />
      </div>
    </section>
  );
}

export default PrayerContainer;
