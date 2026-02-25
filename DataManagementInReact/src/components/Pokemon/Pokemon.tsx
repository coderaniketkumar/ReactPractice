import { type FC } from "react";
import useSWR from "swr";
import {
  StyledCard,
  StyledHeader,
  StyledType,
  StyledTypes,
} from "./Pokemon.styled";
type Props = {
  pokemon: { name: string; url: string };
};
type pokemonType = {
  slot: number;
  type: { name: string; url: string };
};
const Pokemon: FC<Props> = ({ pokemon }) => {
  const { data, error } = useSWR(pokemon.url);
  if (error || data.error) {
    return <div />;
  }
  if (!data) {
    return <div>Loading...</div>;
  }
  const { id, name, sprites, types } = data;
  const image =
    data.id >= 650
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
      : sprites.other.dream_world.front_default ||
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`;
  const pokemonTypes = types.map((typeKind: pokemonType) => typeKind.type.name);
  return (
    <StyledCard pokemonType={pokemonTypes[0]}>
      <StyledHeader>
        <h2>{name}</h2>
        <div>#{id}</div>
      </StyledHeader>
      <img alt={name} src={image} />
      <StyledTypes>
        {pokemonTypes.map((pokemonType: string) => {
          return <StyledType key={pokemonType}>{pokemonType}</StyledType>;
        })}
      </StyledTypes>
    </StyledCard>
  );
};

export default Pokemon;
