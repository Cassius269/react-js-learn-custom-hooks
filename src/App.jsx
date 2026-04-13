import { useEffect, useState } from "react";

function App() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  (useEffect(() => {
    const update = (e) => {
      console.log(e);
      console.log("X", e.pageX);
      setX(e.pageX);

      console.log("Y", e.pageY);
      setY(e.pageY);
    };

    window.addEventListener("mousemove", update);

    return () => window.removeEventListener("mousemove", update);
  }),
    []);

  return (
    <>
      <h1>Hello world</h1>
      <p>Les coordonnées de la souris sur la page</p>
      <ul>
        <li>X:{x} </li>
        <li>y: {y}</li>
      </ul>
    </>
  );
}

export default App;
