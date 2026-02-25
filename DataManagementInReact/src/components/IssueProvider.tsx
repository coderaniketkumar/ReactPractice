import axios from "axios";
import { type FC, useState, useEffect } from "react";
import type { PokemonResult } from "../InterfacesAndTypes/Types";
import { type Props } from "../InterfacesAndTypes/Interfaces";
import { PokemonContext } from "../contexts/IssuesContext";

const PokemonProvider: FC<Props> = ({ children, url }) => {
  // State
  const [pokemonResult, setPokemonContext] = useState<PokemonResult>();
  const fetchIssues = async () => {
    const response = await axios(url);
    if (response) {
      setPokemonContext(response.data);
    }
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchIssues();
  }, []);

  return (
    <PokemonContext.Provider value={{ pokemon: pokemonResult, url }}>
      {children}
    </PokemonContext.Provider>
  );
};
export default PokemonProvider;
