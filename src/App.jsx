import { useEffect, useState } from "react";
import styles from "./assets/styles/App.module.css";
import useTrackMouse from "./assets/hooks/useTrackMouse";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Récupérer les recettes
  useEffect(() => {
    const getRecipes = async () => {
      setError(null);
      try {
        setIsLoading(true);
        const response = await fetch("https://www.restapi.fr/api/recipes");

        if (response.ok) {
          const data = await response.json();

          setRecipes(Array.isArray(data) ? data : [data]);
        } else {
          setError("Oops, une erreur");
        }
      } catch (error) {
        setIsLoading(false);
        setError(`Erreur: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    getRecipes();
  }, []);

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

      {error ? <p>{error}</p> : ""}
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
