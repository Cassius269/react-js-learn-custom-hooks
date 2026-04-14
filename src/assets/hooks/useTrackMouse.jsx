import { useEffect, useState } from "react";

function useTrackMouse() {
  // Gestion de l'état de la fonction
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Gestion des effets de bords du composant qui implémentera le hook
  useEffect(() => {
    const update = (e) => {
      setPosition({
        x: e.pageX,
        y: e.pageY,
      });
    };

    window.addEventListener("mousemove", update);

    return () => window.removeEventListener("mousemove", update);
  }, []);

  // Valeur à retour par le hook personnalisé
  return position;
}

export default useTrackMouse;
