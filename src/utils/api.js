const API_BASE_URL = 'https://openholidaysapi.org';

/**
 * Fetches a list of all supported countries
 * @returns {Promise<Array>} List of countries
 */
export const fetchCountries = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/Countries`);
    if (!response.ok) {
      throw new Error('Failed to fetch countries');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching countries:', error);
    throw error;
  }
};

/**
 * Fetches public holidays for a specific country and year
 * @param {string} countryCode - ISO 3166-1 alpha-2 country code (e.g., 'NL')
 * @param {number} year - Year to fetch holidays for (defaults to current year)
 * @returns {Promise<Array>} List of public holidays
 */
export const fetchPublicHolidays = async (countryCode, year = new Date().getFullYear()) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/PublicHolidays?countryIsoCode=${countryCode}&languageIsoCode=EN&validFrom=${year}-01-01&validTo=${year}-12-31`
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch holidays for ${countryCode}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching holidays:', error);
    throw error;
  }
};
