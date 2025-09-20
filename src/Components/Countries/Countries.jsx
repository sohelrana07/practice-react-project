import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";
import Visited from "../Visited/Visited";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);
  const countriesData = countries.countries;

  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  return (
    <div>
      <div className="details border">
        <h3>In the Countries: {countriesData.length}</h3>
        <h3>Find your favorite Countries...🌍</h3>
        <h3>Visited Countries: {visitedCountries.length}</h3>
      </div>

      <div className="visited">
        {visitedCountries.map((visited, index) => (
          <Visited key={index} visited={visited}></Visited>
        ))}
      </div>

      <div className="countries">
        {countriesData.map((country) => (
          <Country
            key={country.cca3.cca3}
            handleVisitedCountries={handleVisitedCountries}
            country={country}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
