const apiKey = 'b5fb60f2c6f30a5bb205f367550a9f51'; 
const searchInput = document.querySelector('.card_input');
const searchBtn = document.getElementById('searchBtn');
const cityElement = document.getElementById('city');
const tempElement = document.getElementById('temperature');
const humidityElement = document.getElementById('humidity');
const windElement = document.getElementById('wind');
const iconElement = document.querySelector('.card_weather-icon');
const dateElement = document.getElementById('date');


function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}


async function getWeather(cityName) {
    if (!cityName.trim()) {
        alert('Please enter a city name');
        return;
    }

    try {
 
           
        cityElement.textContent = 'Loading...';

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Check the spelling.');
            } else if (response.status === 401) {
                throw new Error('API error. Try again later.');
            } else {
                throw new Error(`Error ${response.status}`);
            }
        }

        const data = await response.json();
        updateWeatherDisplay(data);

    } catch (error) {
        console.error('Error fetching weather:', error);
        alert(`Error: ${error.message}`);
        resetWeatherDisplay();
    }
}


function updateWeatherDisplay(data) {

    cityElement.textContent = `${data.name}, ${data.sys.country}`;
    

    tempElement.textContent = `${Math.round(data.main.temp)}°C`;
    

    const iconCode = data.weather[0].icon;
    iconElement.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    iconElement.alt = data.weather[0].description;
    iconElement.style.display = 'block';
    
    
    humidityElement.textContent = `Humidity: ${data.main.humidity}%`;
    windElement.textContent = `Wind: ${data.wind.speed} m/s`;
}


function resetWeatherDisplay() {
    cityElement.textContent = '-';
    tempElement.textContent = '-°C';
    humidityElement.textContent = 'Humidity: -%';
    windElement.textContent = 'Wind: - m/s';
    iconElement.style.display = 'none';
}


function setupEventListeners() {
    
    searchBtn.addEventListener('click', () => {
        getWeather(searchInput.value);
    });

   
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            getWeather(searchInput.value);
        }
    });
}


function initApp() {
    updateDate();
    setupEventListeners();
    
   
    getWeather('Ulyanovsk'); 
}


document.addEventListener('DOMContentLoaded', initApp);