import { useState, useEffect } from 'react';
import './App.css';
import { fetchCountries, fetchPublicHolidays } from './utils/api';

function App() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('NL'); // Default to Netherlands
  const [countryName, setCountryName] = useState('Netherlands');
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch list of countries when component mounts
  useEffect(() => {
    const loadCountries = async () => {
      try {
        setLoading(true);
        const data = await fetchCountries();
        setCountries(data);
      } catch (err) {
        setError('Failed to load countries. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCountries();
  }, []);

  // Fetch holidays when selected country changes
  useEffect(() => {
    const loadHolidays = async () => {
      if (!selectedCountry) return;
      
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPublicHolidays(selectedCountry);
        setHolidays(data);
        
        // Update the country name in the UI
        if (countries.length > 0) {
          const country = countries.find(c => c.isoCode === selectedCountry);
          if (country) {
            const englishName = country.name.find(n => n.language === 'EN');
            if (englishName) {
              setCountryName(englishName.text);
            }
          }
        }
      } catch (err) {
        setError('Failed to load holidays. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadHolidays();
  }, [selectedCountry, countries]);

  return (
    <div className="app">
      <header>
        <h1>National Holidays</h1>
      </header>
      
      <main>
        <div className="country-selector">
          <label htmlFor="country">Select a country:</label>
          <select 
            id="country" 
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            disabled={loading || countries.length === 0}
          >
            {countries.map(country => {
              // Find the English name for the country
              const englishName = country.name.find(n => n.language === 'EN');
              return (
                <option 
                  key={country.isoCode} 
                  value={country.isoCode}
                >
                  {englishName ? englishName.text : country.isoCode}
                </option>
              );
            })}
          </select>
        </div>

        <div className="holidays">
          <h2>Holidays in {countryName} ({selectedCountry}) - {new Date().getFullYear()}</h2>
          {loading ? (
            <p>Loading holidays...</p>
          ) : error ? (
            <p className="error">{error}</p>
          ) : (
            <ul>
              {holidays.length === 0 ? (
                <p>No holidays found for the selected country.</p>
              ) : (
                holidays.map(holiday => {
                  // Find the English name for the holiday
                  const holidayName = holiday.name.find(n => n.language === 'EN') || holiday.name[0];
                  const holidayDate = new Date(holiday.startDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    weekday: 'long'
                  });
                  
                  return (
                    <li key={holiday.id} className="holiday-item">
                      <span className="holiday-date">{holidayDate}</span>
                      <span className="holiday-name">{holidayName.text}</span>
                      {holiday.nationwide === false && (
                        <span className="holiday-regional">(Regional)</span>
                      )}
                    </li>
                  );
                })
              )}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
