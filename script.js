const $ = (s) => document.querySelector(s);
const spinner = $('#spinner');
const cityTitle = $('#cityTitle');
const container = $('.card_cont');
const rainBars = $('#rainBars');
const rainUnits = $('#rainUnits');
const pin = $('#pin');

const WEATHER = {
    0: { t: 'Clear sky', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/sun-emoji.png" alt="Clear sky" />' },
    1: { t: 'Mainly clear', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/sun-behind-small-cloud.png" alt="Mainly clear" />' },
    2: { t: 'Partly cloudy', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/sun-behind-large-cloud.png" alt="Partly cloudy" />' },
    3: { t: 'Overcast', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-emoji.png" alt="Overcast" />' },
    45: { t: 'Fog', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/fog-emoji.png" alt="Fog" />' },
    48: { t: 'Rime fog', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/fog-emoji.png" alt="Rime fog" />' },
    51: { t: 'Light drizzle', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-rain-emoji.png" alt="Light drizzle" />' },
    53: { t: 'Drizzle', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-rain-emoji.png" alt="Drizzle" />' },
    55: { t: 'Heavy drizzle', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-rain-emoji.png" alt="Heavy drizzle" />' },
    56: { t: 'Freezing drizzle', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-snow-emoji.png" alt="Freezing drizzle" />' },
    57: { t: 'Freezing drizzle', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-snow-emoji.png" alt="Freezing drizzle" />' },
    61: { t: 'Light rain', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-rain-emoji.png" alt="Light rain" />' },
    63: { t: 'Rain', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-rain-emoji.png" alt="Rain" />' },
    65: { t: 'Heavy rain', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-rain-emoji.png" alt="Heavy rain" />' },
    66: { t: 'Freezing rain', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-snow-emoji.png" alt="Freezing rain" />' },
    67: { t: 'Freezing rain', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-snow-emoji.png" alt="Freezing rain" />' },
    71: { t: 'Light snow', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-snow-emoji.png" alt="Light snow" />' },
    73: { t: 'Snow', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/snowflake-emoji.png" alt="Snow" />' },
    75: { t: 'Heavy snow', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/snowflake-emoji.png" alt="Heavy snow" />' },
    77: { t: 'Snow grains', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/snowflake-emoji.png" alt="Snow grains" />' },
    80: { t: 'Rain showers', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-lightning-and-rain.png" alt="Rain showers" />' },
    81: { t: 'Heavy showers', i: '<img width="48" height="48" src="https://img.icons8.com/fluency/48/downpour.png" alt="Heavy showers" />' },
    82: { t: 'Violent showers', i: '<img width="48" height="48" src="https://img.icons8.com/fluency/48/downpour.png" alt="Violent showers" />' },
    85: { t: 'Snow showers', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/cloud-with-snow-emoji.png" alt="Snow showers" />' },
    86: { t: 'Heavy snow showers', i: '<img width="48" height="48" src="https://img.icons8.com/emoji/48/snowflake-emoji.png" alt="Heavy snow showers" />' },
    95: { t: 'Thunderstorm', i: '<img width="48" height="48" src="https://img.icons8.com/fluency/48/stormy-night.png" alt="Thunderstorm" />' },
    96: { t: 'Thunder & hail', i: '<img width="48" height="48" src="https://img.icons8.com/fluency/48/stormy-night.png" alt="Thunder & hail" />' },
    99: { t: 'Severe thunder', i: '<img width="48" height="48" src="https://img.icons8.com/fluency/48/cloud-lightning.png" alt="Severe thunder" />' }
};


function showSpinner() { spinner.classList.add('active'); }
function hideSpinner() { spinner.classList.remove('active'); }

function percentToBarHeight(p) {
    return Math.max(6, Math.round((p / 100) * 180)); // min height so small bars remain visible
}

// Function to reverse geocode using OpenStreetMap Nominatim API
async function getLocationName(lat, lon) {
    const nominatimURL = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
    const proxyURL = `https://api.allorigins.win/get?url=${encodeURIComponent(nominatimURL)}`;

    try {
        const response = await fetch(proxyURL);
        if (!response.ok) {
            throw new Error(`Proxy error! Status: ${response.status}`);
        }

        const proxyData = await response.json();
        const data = JSON.parse(proxyData.contents); // The actual response from Nominatim is inside `contents`

        const locationName = data.display_name || "Unknown location";
        console.log("Location:", locationName);
        return locationName;

    } catch (error) {
        console.error('Error fetching location:', error);
        return null;
    }
}

// ——————————— Open‑Meteo fetchers ———————————
async function geocodeCity(name) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`;
    const r = await fetch(url);
    const j = await r.json();
    if (!j.results || !j.results.length) throw new Error('City not found');
    const c = j.results[0];
    return { lat: c.latitude, lon: c.longitude, label: `${c.name}${c.admin1 ? ', ' + c.admin1 : ''}${c.country ? ', ' + c.country : ''}` };
}

async function fetchForecast(lat, lon) {
    const params = new URLSearchParams({
        latitude: lat,
        longitude: lon,
        current_weather: 'true',
        hourly: 'precipitation_probability',
        daily: 'weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset',
        // timezone: 'auto'
    });
    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error('Forecast error');
    return r.json();
}

// ——————————— Renderers ———————————
function renderCurrent(data) {
    const cw = data.current_weather;
    const tz = data.timezone_abbreviation || data.timezone;
    tzLabel.textContent = tz ? `TZ: ${tz}` : '';

    const code = cw.weathercode;
    const info = WEATHER[code] || { t: 'Unknown', i: '❓' };
    currentTemp.textContent = Math.round(cw.temperature) + '°';
    currentDesc.textContent = info.t;
    currentIcon.textContent = info.i;

    // Try to derive extra meta from daily[0]
    const d0 = 0;
    const sunrise = data.daily.sunrise?.[d0];
    const sunset = data.daily.sunset?.[d0];
    const hum = data.hourly?.relative_humidity_2m?.[0]; // may be undefined – keep simple
    const pres = data.hourly?.pressure_msl?.[0];
    currentMeta.textContent = `Wind ${Math.round(cw.windspeed)} km/h`;
    sunMeta.textContent = `${sunrise ? 'Sunrise ' + new Date(sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''} ${sunset ? ' | Sunset ' + new Date(sunset).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}`;
}

function renderDaily(data) {
    const days = data.daily.time;
    const max = data.daily.temperature_2m_max;
    const min = data.daily.temperature_2m_min;
    const codes = data.daily.weathercode;
    const prob = data.daily.precipitation_probability_max;

    const todayIndex = new Date().getDay();
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    container.innerHTML = '';

    let gridTemplate = '';

    days.slice(0, 7).forEach((dateStr, i) => {
        const date = new Date(dateStr);
        const day = weekdays[date.getDay()];
        const weather = WEATHER[codes[i]] || { i: '❓', t: 'Unknown' };
        const maxTemp = Math.round(max[i]);

        if (date.getDay() === todayIndex) {
            // Add wider card
            container.innerHTML += `
                <div class="card-0">
                    <div class="top">
                        <div>${day}</div>
                        <div>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                    <div class="center">
                        <div class="deg">${maxTemp}°</div>
                        <div class="forcast">${weather.i}</div>
                    </div>
                    <div></div>
                </div>
            `;
            gridTemplate += '3fr ';
        } else {
            // Smaller cards
            container.innerHTML += `
                <div class="card-2">
                    <div class="day">${day}</div>
                    <div class="icon">${weather.i}</div>
                    <div class="deg1">${maxTemp}°</div>
                </div>
            `;
            gridTemplate += '1fr ';
        }
    });

    // Apply the dynamic grid columns
    container.style.gridTemplateColumns = gridTemplate.trim();
}

function renderRainChart(data) {
    // Use the next 8 hours precipitation_probability
    const times = data.hourly.time;
    const probs = data.hourly.precipitation_probability;
    if (!times || !probs) { rainBars.innerHTML = '<p style="color:var(--muted)">No hourly precipitation data</p>'; return; }

    // Find index of current_weather.time
    const nowISO = data.current_weather.time;
    let idx = times.indexOf(nowISO);
    if (idx === -1) {
        // fall back: find first hour >= now
        const now = Date.now();
        idx = times.findIndex(t => new Date(t).getTime() >= now);
        if (idx < 0) idx = 0;
    }
    const hours = times.slice(idx, idx + 8);
    const vals = probs.slice(idx, idx + 8);
    rainUnits.textContent = 'Probability %';
    rainBars.innerHTML = hours.map((t, i) => {
        const h = new Date(t).toLocaleTimeString([], { hour: 'numeric' });
        const v = vals[i] ?? 0;
        const height = percentToBarHeight(v);
        return `<div>
          <div class="bar" style="height:${height}px" title="${v}%"></div>
          <small class="bar_t">${h}</small>
        </div>`;
    }).join('');
}

function setTitle(label) {
    cityTitle.innerHTML = `
        <span>
            ${label.split(",")[0]},
        </span>
        ${label.split(",")[1]}
    `
}

async function loadFor(lat, lon, label) {
    try {
        showSpinner();
        const data = await fetchForecast(lat, lon);
        const location = await getLocationName(lat, lon);
        setTitle(location || label);
        renderDaily(data);
        renderRainChart(data);
        movePin(lat, lon);
    } catch (e) {
        alert(e.message || 'Failed to load weather');
    } finally {
        hideSpinner();
    }
}

function movePin(lat, lon) {
    // crude equirectangular projection inside the decorative box
    const x = ((lon + 180) / 360) * 100; // 0..100
    const y = ((90 - lat) / 180) * 100;  // 0..100
    pin.style.left = x + '%';
    pin.style.top = y + '%';
}

// ——————————— Search ———————————
const submit = async () => {
    const q = $('#searchInput').value.trim();
    if (!q) return;
    showSpinner();
    try {
        const { lat, lon, label } = await geocodeCity(q);
        await loadFor(lat, lon, label);
    } catch (e) {
        alert(e.message || 'Search error');
    } finally { hideSpinner(); }
};


// Enter key
$('#searchInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        submit()
    }
});

// ——————————— Sidebar cities ———————————
const PRESET_CITIES = [
    { name: 'Lagos, NG', lat: 6.5244, lon: 3.3792 },
    { name: 'London, UK', lat: 51.5072, lon: -0.1276 },
    { name: 'Beijing, CN', lat: 39.9042, lon: 116.4074 },
    { name: 'Jerusalem, IL', lat: 31.7683, lon: 35.2137 }
];

async function refreshSidebar() {
    const el = $('#cities');
    el.innerHTML = '';
    for (const c of PRESET_CITIES) {
        try {
            const params = new URLSearchParams({ latitude: c.lat, longitude: c.lon, current_weather: 'true', timezone: 'auto' });
            const r = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
            const j = await r.json();
            const w = j.current_weather || {};
            const info = WEATHER[w.weathercode] || { i: '❓', t: '—' };
            const node = document.createElement('div');
            node.className = 'city';
            node.innerHTML = `
            <div>
              <div style="font-weight:700">${c.name}</div>
              <div class="meta">${info.t}</div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <div class="icon">${info.i}</div>
              <div style="font-weight:700">${w.temperature != null ? Math.round(w.temperature) + '°' : '--'}</div>
            </div>
          `;
            node?.addEventListener('click', () => loadFor(c.lat, c.lon, c.name));
            el.appendChild(node);
        } catch { }
    }
}

// ——————————— Init: geolocate ———————————
(function init() {
    showSpinner();
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude: lat, longitude: lon } = pos.coords;
            await loadFor(lat, lon, 'Your location');
        }, async () => {
            // Fallback: Lagos
            const lat = 6.5244, lon = 3.3792;
            await loadFor(lat, lon, 'Lagos, NG');
        });
    } else {
        loadFor(6.5244, 3.3792, 'Lagos, NG');
    }
})();