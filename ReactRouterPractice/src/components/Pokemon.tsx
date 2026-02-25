import { useNavigation, useRouteLoaderData } from "react-router-dom";
import Pokenmon from "../assets/Pokemon-Logo.png";
import PokemonCard from "./PokemonCard";
import { colors } from "../colors";
import type { pokemon, pokemonType } from "../types";
import { useEffect, useState } from "react";
const pokemonCount = 1025; // Total number of Pokémon available
const batchSize = 100; // Number of Pokémon to load per batch
let currentCount = 0; // Tracks how many Pokémon have been loaded
const Pokemons = () => {
  const [pokemons, setPokemons] = useState<pokemon[]>([]);
  const data = useRouteLoaderData<pokemon[]>("pokemon") ?? [];

  useEffect(() => {
    setPokemons(data);
  }, [data]);

  const navigation = useNavigation();
  const handleLoadMore = async () => {
    const morePokemon = await dataLoader();
    setPokemons((prev) => [...prev, ...morePokemon]);
  };
  if (navigation.state === "loading") {
    return <h1>Loading...</h1>;
  }
  return (
    <>
      <img src={Pokenmon} width={200} />
      <div className="poke-container">
        {pokemons?.map((pokemon: pokemon) => (
          <PokemonCard
            id={pokemon.id}
            height={pokemon.height}
            image={pokemon.image}
            name={pokemon.name}
            type={pokemon.type}
            key={pokemon.name}
            weight={pokemon.weight}
            color={pokemon.color}
          ></PokemonCard>
        ))}
      </div>
      <button
        title="Load more pokemon"
        className="load-more"
        onClick={handleLoadMore}
      >
        Load More
      </button>
    </>
  );
};
// eslint-disable-next-line react-refresh/only-export-components
export const dataLoader = async () => {
  const start = currentCount + 1;
  const end = Math.min(currentCount + batchSize, pokemonCount);
  const pokemons: pokemon[] | undefined = [];
  for (let i = start; i <= end; i++) {
    try {
      const pokemon = await getPokemon(i);
      const image =
        pokemon.id >= 650
          ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
          : pokemon.sprites.other.dream_world.front_default ||
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`;
      const mainTypes = Object.keys(colors);
      const pokeTypes = pokemon.types.map(
        (typeKind: pokemonType) => typeKind.type.name,
      );
      const type =
        mainTypes.find((type) => pokeTypes.includes(type)) ?? "normal";
      const color = colors[type] ?? "normal";
      pokemons.push({
        id: pokemon.id,
        name: pokemon.name,
        weight: pokemon.weight,
        height: pokemon.height,
        image,
        type,
        color,
      });
    } catch (err) {
      console.error(`Failed to fetch Pokémon with ID ${i}:`, err);
    }
  }
  currentCount = end;
  return pokemons;
};

const getPokemon = async (id: number) => {
  // If not in cache, fetch from API
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  const response = await fetch(url);
  const pokemon = await response.json();
  return pokemon;
};
export default Pokemons;
