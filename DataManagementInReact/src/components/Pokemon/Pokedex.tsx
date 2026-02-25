import { type FC, Suspense } from "react";
import useSWR from "swr";
import Pokemon from "./Pokemon";
import LoadingSkeleton from "./LoadingSkeleton";
import { StyledGrid } from "./Pokemon.styled";
const Pokedex: FC = () => {
  const { data } = useSWR(
    "https://pokeapi.co/api/v2/pokemon?limit=150&offset=0",
  );
  console.log(data);
  return (
    <>
      {data.results.map((pokemon: { name: string; url: string }) => {
        return (
          <Suspense
            key={pokemon.name}
            fallback={
              <StyledGrid>
                <LoadingSkeleton />
              </StyledGrid>
            }
          >
            <Pokemon pokemon={pokemon} />
          </Suspense>
        );
      })}
    </>
  );
};
export default Pokedex;
