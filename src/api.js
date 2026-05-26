export const getWeatherData = async (cityName) => {
  const response = await fetch(
    `https://weather-backend-new-b08w.onrender.com/api/weather?city=${cityName}`
  );

  return response.json();
};