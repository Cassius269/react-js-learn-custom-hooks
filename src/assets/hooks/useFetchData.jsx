import { useEffect, useState } from "react";

function useFetchData(url) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Récupérer les recettes
  useEffect(() => {
    const getData = async () => {
      let ignore = false;
      setError(null);
      try {
        setIsLoading(true);
        const response = await fetch(url);

        if (response.ok) {
          if (!ignore) {
            const data = await response.json();
            setData(Array.isArray(data) ? data : [data]);
          }
        } else {
          setError("Oops, une erreur");
        }
      } catch (error) {
        setIsLoading(false);
        setError(`Erreur: ${error.message}`);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    getData();
  }, [url]);

  // Les valeurs à retourner par le hook personnalisé
  return { data, isLoading, error };
}

export default useFetchData;
