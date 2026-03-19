// Weather API service - connects to Laravel backend
import { apiRequest } from './api.js';

const RATE_LIMIT_DELAY = 1000; // 1 second between requests
let lastRequestTime = 0;

const enforceRateLimit = async () => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  if (timeSinceLastRequest < RATE_LIMIT_DELAY) {
    await new Promise(resolve => setTimeout(resolve, RATE_LIMIT_DELAY - timeSinceLastRequest));
  }
  lastRequestTime = Date.now();
};

export const fetchCurrentWeather = async (lat, lon) => {
  const details = await fetchWeatherDetails(lat, lon);
  return {
    ...details.current,
    location: details.location,
  };
};

const openMeteoUrl = (lat, lon) =>
  `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&current=temperature_2m,humidity,wind_speed_10m&timezone=auto&daily=temperature_2m_max,temperature_2m_min,weathercode,moon_phase,sunrise,sunset`;

const mapOpenMeteoToUi = (data) => {
  const { current_weather, current, daily } = data;
  const dailyList = (daily?.time || []).map((date, idx) => ({
    date,
    temp_max: daily.temperature_2m_max?.[idx],
    temp_min: daily.temperature_2m_min?.[idx],
    weathercode: daily.weathercode?.[idx],
    moon_phase: daily.moon_phase?.[idx],
    sunrise: daily.sunrise?.[idx],
    sunset: daily.sunset?.[idx],
    humidity: daily.humidity?.[idx],
  }));

  return {
    location: { name: '', country: '' },
    current: {
      temp: current?.temperature_2m ?? current_weather?.temperature,
      humidity: current?.humidity,
      wind_speed: current?.wind_speed_10m ?? current_weather?.windspeed,
      weathercode: current_weather?.weathercode,
      is_day: current_weather?.is_day,
    },
    daily: dailyList,
  };
};

export const fetchWeatherDetails = async (lat, lon) => {
  try {
    await enforceRateLimit();

    // Prefer backend API when available
    const backend = await apiRequest(`/weather/forecast?lat=${lat}&lon=${lon}`);

    if (backend?.list) {
      const daily = backend.list.slice(0, 7).map((item) => ({
        date: item.dt_txt || new Date((item.dt || 0) * 1000).toISOString(),
        temp_max: item.main?.temp_max,
        temp_min: item.main?.temp_min,
        weathercode: item.weather?.[0]?.id ?? item.weather?.[0]?.main,
        description: item.weather?.[0]?.description,
        icon: item.weather?.[0]?.icon,
        wind_speed: item.wind?.speed,
        humidity: item.main?.humidity,
      }));

      return {
        location: {
          name: backend.city?.name || backend.name || '',
          country: backend.city?.country || backend.sys?.country || '',
        },
        current: {
          temp: backend.main?.temp,
          humidity: backend.main?.humidity,
          wind_speed: backend.wind?.speed,
          feels_like: backend.main?.feels_like,
          pressure: backend.main?.pressure,
          weathercode: backend.weather?.[0]?.id ?? backend.weather?.[0]?.main,
          description: backend.weather?.[0]?.description,
          icon: backend.weather?.[0]?.icon,
        },
        daily,
      };
    }

    // Fallback to Open-Meteo
    const openMeteo = await fetch(openMeteoUrl(lat, lon)).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    }).catch(() => null);

    if (openMeteo) {
      return mapOpenMeteoToUi(openMeteo);
    }

    throw new Error('All weather APIs unavailable');
  } catch (error) {
    console.warn('Weather API error:', error.message);
    return getFallbackWeatherData();
  }
};

export const fetchWeatherByCity = async (cityName) => {
  try {
    await enforceRateLimit();

    // Try backend first
    const backend = await apiRequest(`/weather/search?city=${encodeURIComponent(cityName)}`);
    if (backend?.list?.length > 0) {
      return await fetchWeatherDetails(backend.list[0].coord.lat, backend.list[0].coord.lon);
    }

    // Fallback to Open-Meteo geocoding
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
    );

    if (!geoResponse.ok) throw new Error('Geocoding failed');
    const geoData = await geoResponse.json();

    if (!geoData.results?.[0]) {
      throw new Error(`City "${cityName}" not found`);
    }

    const { latitude, longitude } = geoData.results[0];
    return await fetchWeatherDetails(latitude, longitude);
  } catch (error) {
    console.warn('Weather search error:', error.message);
    throw new Error(`Unable to find weather for "${cityName}"`);
  }
};

export const fetchWeatherForecast = async (lat, lon) => {
  const details = await fetchWeatherDetails(lat, lon);
  return { daily: details.daily, location: details.location, current: details.current };
};

export const searchPlaces = async (query) => {
  if (!query || query.length < 2) return [];
  
  try {
    await enforceRateLimit();
    
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`
    );
    
    if (!response.ok) return [];
    
    const data = await response.json();
    
    if (!data.results) return [];
    
    return data.results.map(result => ({
      id: `${result.latitude},${result.longitude}`,
      name: result.name,
      region: result.admin1 || '',
      country: result.country || '',
      latitude: result.latitude,
      longitude: result.longitude,
      displayName: `${result.name}${result.admin1 ? ', ' + result.admin1 : ''}${result.country ? ', ' + result.country : ''}`
    }));
  } catch (error) {
    console.warn('Place search error:', error.message);
    return [];
  }
};

export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve({
        lat: position.coords.latitude,
        lon: position.coords.longitude
      }),
      (error) => reject(new Error('Location access denied'))
    );
  });
};

const getFallbackWeatherData = () => {
  const mockDaily = Array.from({ length: 7 }).map((_, idx) => {
    const date = new Date(Date.now() + idx * 24 * 60 * 60 * 1000).toISOString();
    return {
      date,
      temp_max: 28 + idx,
      temp_min: 20 + idx,
      weathercode: 1,
      moon_phase: 0.5,
      sunrise: new Date(Date.now() + idx * 24 * 60 * 60 * 1000).toISOString(),
      sunset: new Date(Date.now() + idx * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000).toISOString(),
      humidity: 65,
    };
  });

  return {
    location: { name: 'Default Location', country: 'Unknown' },
    current: {
      temp: 28,
      humidity: 65,
      wind_speed: 3.6,
      pressure: 1013,
      feels_like: 26,
      weathercode: 0,
      is_day: 1
    },
    daily: mockDaily,
  };
};