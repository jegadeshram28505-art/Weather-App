const apiKey = '06011d98ab871f8c1f63632c727303cc';

    document.getElementById('getWeather').addEventListener('click', () => {
      const city = document.getElementById('city').value.trim();
      if (!city) {
        alert('Please enter a city name');
        return;
      }

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error('City not found');
          }
          return response.json();
        })
        .then(data => {
          const weatherDiv = document.getElementById('weather');
          weatherDiv.innerHTML = `
            <h3>Weather in ${data.name}</h3>
            <p>🌡️ Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity} %</p>
            <p>🌤️ Description: ${data.weather[0].description}</p>
          `;
        })
        .catch(err => {
          alert(err.message);
        });
    });