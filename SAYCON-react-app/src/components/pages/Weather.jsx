import WeatherWidget from '../weather/WeatherWidget';
import ForecastDisplay from '../weather/ForecastDisplay';

export default function Weather() {
  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>Weather</h1>
      <p style={{ color: "var(--muted)", marginBottom: "var(--spacing-xl)", fontSize: "14px" }}>Current weather conditions and forecast.</p>

      <div className="grid-responsive">
        <WeatherWidget />
        <ForecastDisplay />
      </div>
    </div>
  );
}