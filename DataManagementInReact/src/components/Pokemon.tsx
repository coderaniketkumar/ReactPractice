import { useContext } from "react";
import { PokemonContext } from "../contexts/IssuesContext";

const Pokemon = () => {
  const pokemonResult = useContext(PokemonContext);

  if (!pokemonResult?.pokemon) {
    return <div>Loading...</div>;
  }
  console.log(pokemonResult?.pokemon);
  return <>Issue Component</>;
};
export default Pokemon;
