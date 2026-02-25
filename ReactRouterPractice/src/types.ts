export type pokemon = {
  id: number;
  name: string;
  weight: number;
  height: number;
  image: string;
  type: string;
  color: string;
};

export type pokemonType = {
  slot: number;
  type: { name: string; url: string };
};
