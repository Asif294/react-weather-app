import { useState } from 'react';
import axios from 'axios';
import './index.css';
function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const API_KEY = '7e5d6ce821da44e1281048e525c0b5e5'; // Replace with your OpenWeatherMap API key
  const fetchWeather = async () => {
    try {
      const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      setWeather(res.data);
    } catch (err) {
      console.error(err);
      setWeather(null);
    }
  };
  const handleChange = (e) => {
    setCity(e.target.value);
  };
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100 p-4">
      <h1 className="text-3xl font-bold mb-4">Weather App</h1>
      <div className="flex gap-2 mb-4">
        <input type="text" placeholder="Enter city" className="px-4 py-2 border rounded-md" name="city" value={city}onChange={handleChange} />
        <button onClick={fetchWeather} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Get Weather</button>
      </div>
      {weather && (
        <div className="bg-white p-6 rounded  shadow-md text-center w-72">
          <h2 className="text-2xl font-bold   mb-2">{weather.name}</h2>
          <p className="text-xl">{weather.main.temp} °C</p>
          <p>{weather.weather[0].description}</p>
         
          <img src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="weather icon" className="mx-auto mt-2"/>
        </div>
      )}
    </div>
  );
}
export default App;