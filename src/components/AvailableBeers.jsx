import React from "react";

//en la linea 4 uso destructuring
const AvailableBeers = ({ beers }) => {
  const availableBeers = beers.filter((beer) => beer.available);
  return (
    <div>
      <h2> Cervezas disponibles </h2>
      <ul>
        {availableBeers.map((beer) => (
          <li key={beer.id}>
            {beer.beerName} -Estilo: {beer.beerStyle}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AvailableBeers;
