import { Product } from "./Product";


// se encarga de mostrar lista de productos
export const Products = ({products}) => {
  return (
    <>
    <h2>Lista de productos</h2>
      {products.map((prod, index) => (
        <Product key={index} name={prod} />
      ))}
     </>
  )
 
}

export default Products;
