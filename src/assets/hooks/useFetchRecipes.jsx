import { useEffect, useState } from "react";

function useFetchRecipes() {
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

  // Les valeurs à retourner par le hook personnalisé
  return { recipes, isLoading, error };
}

export default useFetchRecipes;
