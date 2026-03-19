import { useState, useEffect } from 'react';
import { fetchWeatherForecast, getCurrentLocation } from '../../services/weather';

const weatherCodeToEmoji = (code) => {
  const mapping = {
    0: '☀️',
    1: '🌤️',
    2: '⛅',
    3: '☁️',
    45: '🌫️',
    48: '🌫️',
    51: '🌦️',
    53: '🌦️',
    55: '🌧️',
    56: '🌧️',
    57: '🌧️',
    61: '🌧️',
    63: '🌧️',
    65: '🌧️',
    71: '🌨️',
    73: '🌨️',
    75: '🌨️',
    80: '🌧️',
    81: '🌧️',
    82: '⛈️',
    95: '⛈️',
    96: '⛈️',
    99: '⛈️',
  };

  return mapping[code] || '🌥️';
};

const moonPhase = (phase) => {
  if (phase == null || Number.isNaN(phase)) return { label: 'Unknown', icon: '🌑' };

  const normalized = ((phase % 1) + 1) % 1;
  if (normalized === 0) return { label: 'New Moon', icon: '🌑' };
  if (normalized < 0.125) return { label: 'Waxing Crescent', icon: '🌒' };
  if (normalized < 0.25) return { label: 'First Quarter', icon: '🌓' };
  if (normalized < 0.375) return { label: 'Waxing Gibbous', icon: '🌔' };
  if (normalized < 0.5) return { label: 'Full Moon', icon: '🌕' };
  if (normalized < 0.625) return { label: 'Waning Gibbous', icon: '🌖' };
  if (normalized < 0.75) return { label: 'Last Quarter', icon: '🌗' };
  if (normalized < 0.875) return { label: 'Waning Crescent', icon: '🌘' };
  return { label: 'New Moon', icon: '🌑' };
};

const formatDate = (iso) => {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
};

const ForecastDisplay = () => {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForecast = async () => {
      try {
        const { lat, lon } = await getCurrentLocation();
        const data = await fetchWeatherForecast(lat, lon);
        setForecast(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, []);

  if (loading) return <div>Loading forecast...</div>;
  if (error) return <div>Error: {error}</div>;

  const days = forecast?.daily?.slice(0, 7) ?? [];

  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
      <h3>7-Day Forecast</h3>
      <div style={{ display: 'grid', gap: '12px' }}>
        {days.map((day) => {
          const moon = moonPhase(day.moon_phase);
          return (
              <div key={day.date} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{formatDate(day.date)}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <span style={{ fontSize: '18px' }}>{weatherCodeToEmoji(day.weathercode)}</span>
                    <span style={{ fontSize: '14px' }}>{Math.round(day.temp_min ?? 0)}° / {Math.round(day.temp_max ?? 0)}°</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--muted)' }}>
                  <div style={{ marginBottom: '4px' }}>{moon.icon} {moon.label}</div>
                  {day.humidity && <div style={{ color: 'var(--muted)' }}>💧 {day.humidity}%</div>}
                </div>
              </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastDisplay;