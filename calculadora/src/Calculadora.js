import { useState } from "react";

const Calculadora = () => {
  const [contador, setContador] = useState("");
  const [operador, setOperador] = useState("");
  const [primerNumero, setPrimerNumero] = useState("");
  const [resultado, setResultado] = useState("");

  // Concatenar números en pantalla
  function concatenar(num) {
    setContador(contador + num);
  }

  // Guardar el primer número y el operador seleccionado
  function guardarOperacion(op) {
    if (contador === "") return;
    setPrimerNumero(contador);
    setOperador(op);
    setContador("");
  }

  // Calcular el resultado de acuerdo al operador
  function calcularResultado() {
    try {
      const num1 = parseFloat(primerNumero);
      const num2 = parseFloat(contador);
      let res = 0;

      if (isNaN(num1) || isNaN(num2)) {
        setResultado("Error");
        return;
      }

      if (operador === "+") {
        res = num1 + num2;
      } else if (operador === "-") {
        res = num1 - num2;
      } else if (operador === "*") {
        res = num1 * num2;
      } else if (operador === "/") {
        if (num2 === 0) {
          setResultado("Error (÷0)");
          return;
        }
        res = num1 / num2;
      } else {
        setResultado("Operador inválido");
        return;
      }

      setResultado(res);
      setContador(res.toString());
      setPrimerNumero("");
      setOperador("");
    } catch (error) {
      setResultado("Error");
    }
  }

  // Borrar todo
  function limpiar() {
    setContador("");
    setPrimerNumero("");
    setOperador("");
    setResultado("");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Calculadora</h2>
      <div
        style={{
          border: "2px solid #ccc",
          borderRadius: "10px",
          padding: "15px",
          width: "200px",
          margin: "auto",
          backgroundColor: "#f8f8f8",
        }}
      >
        <div style={{ marginBottom: "10px" }}>
          <label>{contador || resultado || "0"}</label>
        </div>

        <div>
          <button onClick={() => concatenar(7)}>7</button>
          <button onClick={() => concatenar(8)}>8</button>
          <button onClick={() => concatenar(9)}>9</button>
          <br />
          <button onClick={() => concatenar(4)}>4</button>
          <button onClick={() => concatenar(5)}>5</button>
          <button onClick={() => concatenar(6)}>6</button>
          <br />
          <button onClick={() => concatenar(1)}>1</button>
          <button onClick={() => concatenar(2)}>2</button>
          <button onClick={() => concatenar(3)}>3</button>
          <br />
          <button onClick={() => concatenar(0)}>0</button>
          <button onClick={() => guardarOperacion("+")}>+</button>
          <button onClick={() => guardarOperacion("-")}>-</button>
          <br />
          <button onClick={() => guardarOperacion("*")}>*</button>
          <button onClick={() => guardarOperacion("/")}>/</button>
          <button onClick={calcularResultado}>=</button>
          <br />
          <button onClick={limpiar}>C</button>
        </div>
      </div>
    </div>
  );
};

export default Calculadora;
