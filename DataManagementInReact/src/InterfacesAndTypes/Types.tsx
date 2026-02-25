export type PokemonResult = {
  count: number;
  next: string;
  previous: string;
  results: PokemonData[];
};
type PokemonData = {
  name: string;
  url: string;
};
