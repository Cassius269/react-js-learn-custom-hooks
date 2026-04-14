// import styles from "./assets/styles/App.module.css";
// import useTrackMouse from "./assets/hooks/useTrackMouse";
import useFetchData from "./assets/hooks/useFetchData";

function App() {
  // Utilisation du hook personnalisé
  const {
    data: recipes,
    isLoading,
    error,
  } = useFetchData("https://www.restapi.fr/api/recipes");

  return (
    <>
      <h1>Hello world</h1>
      {isLoading ? (
        <p>Chargement en cours...</p>
      ) : (
        <ul>
          {recipes.map((r) => (
            <li key={r._id}>{r.title}</li>
          ))}
        </ul>
      )}

      {error && <p>{error}</p>}
    </>
  );
}

// function App() {
//   // utilisation de hook personnalisé useTrackMouse()
//   const position = useTrackMouse();

//   return (
//     <>
//       <h1>Hello world</h1>
//       <div className={styles.divLocation}>
//         <p>Les coordonnées de la souris sur la page</p>
//         <ul>
//           <li>X:{position.x} </li>
//           <li>y: {position.y}</li>
//         </ul>
//       </div>
//     </>
//   );
// }
export default App;
