import React from "react";
import "./Visited.css";

const Visited = ({ visited }) => {
  console.log(visited.capital.capital[0]);

  return (
    <div className="visitedStyles">
      <img
        style={{ width: "50%", height: "90%", borderRadius: "15px" }}
        src={visited.flags.flags.png}
        alt={visited.flags.flags.alt}
      />
      <div>
        <h5 className="text">name: {visited.name.common}</h5>
        <h5>capital: {visited.capital.capital[0]}</h5>
      </div>
    </div>
  );
};

export default Visited;
