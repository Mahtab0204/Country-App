import React, { useState, useEffect } from 'react';
import './App.css';
import Countries from './Components/Countries';
import Search from './Components/Search';

const url =
"https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population,cca3";

function App() {

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);

  const fetchData = async (url) => {
    setIsLoading(true);

    try {
      const response = await fetch(url);
      const data = await response.json();

      setCountries(data);
      setFilteredCountries(data);

      setIsLoading(false);
      setError(null);

    } catch (e) {
      setIsLoading(false);
      setError(e);
    }
  };

  useEffect(() => {
    fetchData(url);
  }, []);

  // REMOVE COUNTRY
  const handleRemoveCountry = (name) => {
    const updatedCountries = filteredCountries.filter(
      (country) => country.name.common !== name
    );

    setFilteredCountries(updatedCountries);
  };

  // SEARCH COUNTRY
  const handleSearch = (searchValue) => {

    const value = searchValue.toLowerCase();

    const filteredCountries = countries.filter((country) =>
      country.name.common.toLowerCase().startsWith(value)
    );

    setFilteredCountries(filteredCountries);
  };

  return (
    <div className="App">

      <h1>Country App</h1>

      <Search onSearch={handleSearch} />

      {isLoading && <h3>Loading...</h3>}

      {error && <h3>{error.message}</h3>}

      <Countries
        countries={filteredCountries}
        onRemoveCountry={handleRemoveCountry}
      />

    </div>
  );
}

export default App;