async function getWeather() {
    const city = document.getElementById('city').value;
  const resultDiv = document.getElementById('result');

  if (!city) {
    resultDiv.innerHTML = "⚠️ Ingresa una ciudad";
    return;
  }
  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoRes.json();

    if (!geoData.results) {
      resultDiv.innerHTML = "❌ Ciudad no encontrada";
      return;
    }
    const lat = geoData.results[0].latitude;
    const lon = geoData.results[0].longitude;

    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const weatherData = await weatherRes.json();

    const weather = weatherData.current_weather;
    resultDiv.innerHTML = `
      <p><strong>Temperatura:</strong> ${weather.temperature} °C</p>
      <p><strong>Viento:</strong> ${weather.windspeed} km/h</p>
    `;

  } catch (error) {
    resultDiv.innerHTML = "❌ Error al obtener datos";
  }
}
