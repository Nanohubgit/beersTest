const ChangeDollar = ({ dolar, onChange }) => {
  const handleChange = (e) => {
    //detecta cambios en el input
    const valor = Number(e.target.value);
    onChange(valor);
  };

  return (
    <div>
      <label>
        1 USD por:
        <input 
        required
        type="number"
        min ="0"
        value={dolar}
        onChange={handleChange}
         />
      </label>
    </div>
  );
};

export default ChangeDollar;
