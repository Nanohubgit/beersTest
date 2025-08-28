import { useState } from "react";

const NewBeer = ({onAdd}) => {

    const [form, setForm] = useState({
        beerName: '',
        beerStyle: '',
        price: '',
        available: true,
    });

    const [error, setError] = useState('');

    const handleChange = (e) =>{
        const {name, value, type, checked} = e.target; //obj que me trae muchas propiedades (hago destructuring
        //de e.target para traerme todos los atributos)asi luego puedo compararlo con que tipo de dato estoy escuchando
        // y como guardarlo
        setForm((prev) => ({
            ...prev,
            [name] : type === 'checkbox' ? checked: value,
            // si el input es checkbox guardamos booleano, sino guardamos el value del input
        }))
    }

const handleSubmit = (e) => {
e.preventDefault();

// hacemos algunas validaciones
const beerName = form.beerName.trim(); 
const beerStyle = form.beerStyle.trim();
const priceNum = Number(form.price);

if (!beerName || !beerStyle || priceNum <=0){   
    setError("Falta completar nombre,estilo o precio (mayor a 0)")
}
//le paso  al comp padre, attraves de onAdd el objeto con la nueva cerveza que espera recibir
onAdd({
    beerName,
    beerStyle,
    price:priceNum,
    available:form.available


});

//limpiamos el form
setForm()

}

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>
                    Nombre:
                    <input
                    name="beerName"
                    type="text" 
                    value={form.beerName}
                    onChange={handleChange}
                    />
                </label>
                <label>
                    Estilo:
                    <input
                    name="beerStyle"
                    type="text" 
                    value={form.beerStyle}
                    onChange={handleChange}
                    />
                </label>
                <label>
                    Precio (USD):
                    <input
                    name="price"
                    type="number" 
                    value={form.price}
                    onChange={handleChange}
                    min='0'
                    />
                </label>
                <label>
                    Disponible:
                    <input
                    name="available"
                    type="checkbox" 
                    value={form.available}
                    onChange={handleChange}
                    />
                </label>
                {error &&(<p style={{color:"red"}}>{error}</p>)}

                <button type="submit">Agregar cerveza</button>
            </div>
        </form>
    );
};

export default NewBeer;