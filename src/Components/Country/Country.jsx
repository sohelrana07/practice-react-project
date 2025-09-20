import React, { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries }) => {
  const [isVisited, setVisited] = useState(false);

  const handleToggle = () => {
    setVisited(!isVisited);
    handleVisitedCountries(country);
  };

  return (
    <div className={`country ${isVisited && "visited-bg"}`}>
      <img
        className="image"
        src={country.flags.flags.png}
        alt={country.flags.flags.alt}
      />
      <h3 className="wrap" title={country.name.common}>
        Name: {country.name.common}
      </h3>
      <p>Region: {country.region.region}</p>
      <p>Capital: {country.capital.capital[0]}</p>
      <p>Population: {country.population.population}</p>
      <p
        title={
          country.population.population > 1000000
            ? "Big country"
            : "Small country"
        }
      >
        Land Area: {country.area.area}
      </p>
      <button className={`${isVisited || "btn"}`} onClick={handleToggle}>
        {isVisited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
