const BeerList = ({beers, dolar})  => {
  //crear una const para convertir de dolar a ARS
  //const dolar = 1200;
  
  //crear una nueva lista con los precios en ARS (map)
  //si en la linea 1 en vez de poner props hubiese usado destructuring,en  la linea 7 no haria falta hacer props.beer
  const beersInARS = beers.map((beer) => ({
    // hacemos una copia de todas las propiedades del objeto beer
    ...beer,
    // sobrescribimos la propiedad Ñprice
    price: beer.price * dolar,
  }));

  // mostrar la lista de cervezas, previamente pasando el precio a ARS
  return (
    <div>
      <h2>Lista de Cervezas</h2>
      <ul>
        {beersInARS.map((beer) => (
          <li key={beer.id}>
            {beer.beerName} - Estilo: {beer.beerStyle} -Precio: ${beer.price}
            -Disponibilidad: {beer.available == true ? "SI" : "NO"}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BeerList;
