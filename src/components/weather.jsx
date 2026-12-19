import { useState } from "react";
import axios from "axios";
import "../app.css";





function Weather() {

    const [city, setCity] = useState("");

    const [weather, setWeather] = useState(null);

    const [error, setError] = useState("");


    const getWeather = async () => {

    console.log("Search button clicked!");

    try {

        const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await axios.get(URL);

        setWeather(response.data);
        setError("");

    }
    catch (error) {

        console.log(error);

        setWeather(null);
        setError("City not found or API request failed.");

    }

};

   
return (
    <main className="weather-container">

        <h1 className="app-title">Weather Report</h1>

        <div className="search-box">
            <input
                type="text"
                placeholder="Enter city name..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={getWeather}>
                Search
            </button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
            <section className="weather-card">

                <h2>{weather.name}</h2>

                <h1>{weather.main.temp}°C</h1>

                <p className="description">
                    {weather.weather[0].description}
                </p>

                <div className="weather-details">

                    <div>
                        <h3>Humidity</h3>
                        <p>{weather.main.humidity}%</p>
                    </div>

                    <div>
                        <h3>Wind Speed</h3>
                        <p>{weather.wind.speed} m/s</p>
                    </div>

                </div>

            </section>
        )}

    </main>
);

}

export default Weather;