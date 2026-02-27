async function getWeather() {
    const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';
    const location = document.getElementById('location-input').value;
    const weatherDisplay = document.getElementById('weather-display');
    weatherDisplay.innerHTML = '';

    if (location.trim() === '') {
        weatherDisplay.innerHTML = '<p>Please enter a location.</p>';
        return;
    }

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`);
        if (!response.ok) throw new Error('Location not found');

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        weatherDisplay.innerHTML = `<p>Error: ${error.message}</p>`;
    }
}

function displayWeather(data) {
    const weatherDisplay = document.getElementById('weather-display');

    const weatherHTML = `
        <div class="weather-info">
            <i class="fas fa-map-marker-alt"></i> <strong>Location:</strong> ${data.name}, ${data.sys.country}
        </div>
        <div class="weather-info">
            <i class="fas fa-temperature-low"></i> <strong>Temperature:</strong> ${data.main.temp} °C
        </div>
        <div class="weather-info">
            <i class="fas fa-tint"></i> <strong>Humidity:</strong> ${data.main.humidity} %
        </div>
        <div class="weather-info">
            <i class="fas fa-wind"></i> <strong>Wind Speed:</strong> ${data.wind.speed} m/s
        </div>
        <div class="weather-info">
            <i class="fas fa-cloud"></i> <strong>Weather:</strong> ${data.weather[0].description}
        </div>
    `;

    weatherDisplay.innerHTML = weatherHTML;
}
