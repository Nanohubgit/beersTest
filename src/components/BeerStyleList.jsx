const BeerStyleList = ({ beers }) => {
  //mostrar por pantalla   solamente los estilos de cerveza
  //puedo agregar un arreglo vacio y agregar los estilos sin repetir
  //forEach,include,push

  const styles = [];

  beers.forEach((beer) => {
    if (!styles.includes(beer.beerStyle)) {
      styles.push(beer.beerStyle);
    }
  });

  return (
    <div>
      <h2>Estilos de cervezas</h2>
      <ul>
        {styles.map((style,index) => (
          <li key={index}>{style}</li>
          //style hace referencia  a cada elemento del arreglo
          // index es el indice del elemento del array
        ))}
      </ul>
    </div>
  );
};

export default BeerStyleList;
