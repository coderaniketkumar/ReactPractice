import type { PokemonResult } from "./Types";

export interface Pokemon_Context {
  pokemon?: PokemonResult;
  url: string;
}
export interface Props {
  url: string;
  children: React.ReactNode;
}
