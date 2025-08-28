const beerStyleCounter = ({ beers }) => {
  //podemos hacer un filter para filtrar las cervezas por estilo
  //red e ipa, aplicar length y eso lo guardamos en una variable
  const redCount = beers.filter((beer) => beer.beerStyle == "Red").length;
  const IPACount = beers.filter((beer) => beer.beerStyle == "IPA").length;
return(
  <div>
    <h2>Cantidad de cervezas Red e IPA</h2>
    <p>Estilo Red: {redCount} </p>
    <p>Estilo IPA: {IPACount}</p>
  </div>
)};

export default beerStyleCounter;
