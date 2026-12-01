import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profil() {

  const utilisateur = useContext(UserContext);
  return <h2>Bonjour {utilisateur}</h2>
}

export default Profil