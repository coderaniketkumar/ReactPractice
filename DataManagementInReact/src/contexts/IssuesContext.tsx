import { createContext } from "react";
import type { Pokemon_Context } from "../InterfacesAndTypes/Interfaces";

export const PokemonContext = createContext<Pokemon_Context | null>(null);
