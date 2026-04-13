import { useEffect, useState } from "react";

function useTrackMouse() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  useEffect(() => {
    const update = (e) => {
      console.log(e);
      console.log("X", e.pageX);
      setX((x) => e.pageX);

      console.log("Y", e.pageY);
      setY((y) => e.pageY);
    };

    window.addEventListener("mousemove", update);

    // nettoyer l'évenement de l'objet window
    return () => window.removeEventListener("mousemove", update);
  }, []);

  return [x, y];
}

export default useTrackMouse;
