import { useEffect, useState } from "react";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const API_URL = "https://api-productos-bte0.onrender.com/productos"; // luego pondremos la URL de Render

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error al obtener productos:", err));
  }, []);

  return (
    <div>
      <h2>Lista de productos</h2>
      {productos.length === 0 ? (
        <p>No hay productos</p>
      ) : (
        <ul>
          {productos.map((p) => (
            <li key={p.id}>
              {p.nombre} - ${p.precio}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
