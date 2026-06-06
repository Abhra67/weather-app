const API_KEY = "4017de4d1142b964827c10cda883ecc1";

const icons = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "🌤️",
  "03d": "☁️", "03n": "☁️",
  "04d": "☁️", "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌦️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const errorMsg = document.getElementById("errorMsg");
  const weatherCard = document.getElementById("weatherCard");

  // Reset
  errorMsg.classList.add("hidden");
  weatherCard.classList.add("hidden");

  if (!city) {
    showError("শহরের নাম লিখুন!");
    return;
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      showError("শহর খুঁজে পাওয়া যায়নি। আবার চেষ্টা করুন।");
      return;
    }

    // Data দেখাও
    document.getElementById("cityName").textContent = data.name + ", " + data.sys.country;
    document.getElementById("weatherIcon").textContent = icons[data.weather[0].icon] || "🌤️";
    document.getElementById("temp").textContent = Math.round(data.main.temp) + "°C";
    document.getElementById("desc").textContent = data.weather[0].description;
    document.getElementById("humidity").textContent = data.main.humidity + "%";
    document.getElementById("wind").textContent = Math.round(data.wind.speed * 3.6) + " km/h";
    document.getElementById("visibility").textContent = (data.visibility / 1000).toFixed(1) + " km";
    document.getElementById("pressure").textContent = data.main.pressure + " hPa";

    weatherCard.classList.remove("hidden");

  } catch (error) {
    showError("কিছু একটা সমস্যা হয়েছে। ইন্টারনেট চেক করো।");
  }
}

function showError(msg) {
  const errorMsg = document.getElementById("errorMsg");
  errorMsg.textContent = "⚠️ " + msg;
  errorMsg.classList.remove("hidden");
}

// Enter key চাপলেও কাজ করবে
document.getElementById("cityInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") getWeather();
});