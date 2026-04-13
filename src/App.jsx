import styles from "./assets/styles/App.module.css";
import useTrackMouse from "./assets/hooks/useTrackMouse";

function App() {
  // utilisation de hook personnalisé useTrackMouse()
  const [x, y] = useTrackMouse();

  return (
    <>
      <h1>Hello world</h1>
      <div className={styles.divLocation}>
        <p>Les coordonnées de la souris sur la page</p>
        <ul>
          <li>X:{x} </li>
          <li>y: {y}</li>
        </ul>
      </div>
    </>
  );
}

export default App;
