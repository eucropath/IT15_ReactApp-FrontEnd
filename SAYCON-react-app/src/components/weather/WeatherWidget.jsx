import { useState, useEffect } from 'react';
import { fetchWeatherDetails, getCurrentLocation, fetchWeatherByCity, searchPlaces } from '../../services/weather';

const weatherCodeToEmoji = (code, isDay) => {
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

  if (typeof code === 'string') {
    const base = code.slice(0, 2);
    const isNight = code.endsWith('n');
    return {
      '01': isNight ? '🌙' : '☀️',
      '02': '⛅',
      '03': '☁️',
      '04': '☁️',
      '09': '🌧️',
      '10': '🌦️',
      '11': '⛈️',
      '13': '🌨️',
      '50': '🌫️',
    }[base] || '🌥️';
  }

  return mapping[code] || (isDay ? '☀️' : '🌙');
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

const formatTime = (iso) => {
  if (!iso) return '—';
  const date = new Date(iso);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const { lat, lon } = await getCurrentLocation();
        const data = await fetchWeatherDetails(lat, lon);
        setWeather(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        // Use fallback data
        setWeather({
          location: { name: 'Current Location', country: 'Unknown' },
          current: { temp: 28, humidity: 65, wind_speed: 3.6, weathercode: 0, is_day: 1 },
          daily: []
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setSearchInput(value);
    setError(null);

    if (value.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    setLoadingSuggestions(true);
    try {
      const results = await searchPlaces(value);
      setSuggestions(results);
      setShowSuggestions(true);
    } catch (err) {
      setSuggestions([]);
      setShowSuggestions(false);
    } finally {
      setLoadingSuggestions(false);
    }
  };

  const handleSelectPlace = async (place) => {
    setSearching(true);
    try {
      const data = await fetchWeatherDetails(place.latitude, place.longitude);
      setWeather(data);
      setError(null);
      setSearchInput('');
      setSuggestions([]);
      setShowSuggestions(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setSearching(true);
    try {
      const data = await fetchWeatherByCity(searchInput);
      setWeather(data);
      setError(null);
      setSearchInput('');
      setSuggestions([]);
      setShowSuggestions(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  };

  if (loading) return <div style={{ padding: '20px', color: 'var(--muted)' }}>Loading weather...</div>;

  const current = weather?.current ?? {};
  const today = weather?.daily?.[0] ?? {};
  const moon = moonPhase(today.moon_phase);
  const icon = weatherCodeToEmoji(current.weathercode ?? current.icon, current.is_day);

  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '18px' }}>Current Weather</h3>
          <p style={{ margin: '8px 0 4px', color: 'var(--muted)' }}>{weather.location?.name ? `${weather.location.name}${weather.location.country ? ', ' + weather.location.country : ''}` : 'Current Location'}</p>
        </div>
        <div style={{ fontSize: '40px', lineHeight: 1 }}>{icon}</div>
      </div>

      {/* Location Search */}
      <form onSubmit={handleSearch} style={{ marginBottom: '16px', position: 'relative' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={searchInput}
            onChange={handleInputChange}
            onFocus={() => searchInput.length >= 2 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search city..."
            className="input-field"
            style={{ flex: 1 }}
          />
          <button
            type="submit"
            disabled={searching}
            style={{
              padding: '8px 16px',
              background: 'var(--accent)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: searching ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              opacity: searching ? 0.6 : 1
            }}
          >
            {searching ? '...' : '🔍'}
          </button>
        </div>

        {/* Search Suggestions Dropdown */}
        {showSuggestions && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: '4px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            zIndex: 50,
            maxHeight: '300px',
            overflowY: 'auto'
          }}>
            {loadingSuggestions ? (
              <div style={{ padding: '12px', color: 'var(--muted)', fontSize: '13px', textAlign: 'center' }}>
                Searching places...
              </div>
            ) : suggestions.length > 0 ? (
              suggestions.map((place) => (
                <div
                  key={place.id}
                  onMouseDown={() => handleSelectPlace(place)}
                  style={{
                    padding: '12px 16px',
                    borderBottom: '1px solid var(--border)',
                    cursor: 'pointer',
                    transition: 'background 0.15s',
                    background: 'transparent'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface2)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text)' }}>
                    {place.name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>
                    {place.displayName.split(place.name).pop()}
                  </div>
                </div>
              ))
            ) : searchInput.length >= 2 ? (
              <div style={{ padding: '12px', color: 'var(--muted)', fontSize: '13px', textAlign: 'center' }}>
                No places found
              </div>
            ) : null}
          </div>
        )}
      </form>

      {error && <div style={{ padding: '8px', background: 'rgba(255,0,0,0.1)', borderRadius: '6px', color: 'var(--red)', fontSize: '12px', marginBottom: '12px' }}>{error}</div>}

      <div style={{ marginTop: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div>
          <div style={{ fontSize: '48px', fontWeight: 700 }}>{Math.round(current.temp ?? 0)}°</div>
          <div style={{ color: 'var(--muted)', marginTop: '4px', fontSize: '14px' }}>{current.description || 'Clear'}</div>
          <div style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '4px' }}>Feels like {Math.round(current.feels_like ?? current.temp ?? 0)}°</div>
        </div>
        <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
          <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>💧</span>
            <span><strong>Humidity:</strong> {current.humidity ?? '—'}%</span>
          </div>
          <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>💨</span>
            <span><strong>Wind:</strong> {current.wind_speed ?? '—'} m/s</span>
          </div>
          <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🔽</span>
            <span><strong>Pressure:</strong> {current.pressure ?? '—'} mb</span>
          </div>
          <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🌅</span>
            <span><strong>Sunrise:</strong> {formatTime(today.sunrise)}</span>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🌆</span>
            <span><strong>Sunset:</strong> {formatTime(today.sunset)}</span>
          </div>
          <div style={{ padding: '10px', borderRadius: '10px', background: 'rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: '18px' }}>{moon.icon}</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '4px' }}>{moon.label}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
