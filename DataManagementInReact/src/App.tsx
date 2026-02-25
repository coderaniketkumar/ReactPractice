import "./App.css";
import { SWRConfig } from "swr";
import fetcher from "./components/Pokemon/fetcher";
import PokeContainer from "./components/Pokemon/PokeContainer";
import {
  StyledTitle,
  StyledPokedex,
} from "./components/Pokemon/Pokemon.styled";
// import IssueProvider from "./components/IssueProvider";
// import Pokemon from "./components/Pokemon";

function App() {
  return (
    <>
      {/* <IssueProvider url="https://pokeapi.co/api/v2/pokemon?limit=1000&offset=0">
        <Pokemon />
      </IssueProvider> */}
      <StyledTitle>Pokedex</StyledTitle>
      <SWRConfig value={{ fetcher, suspense: true }}>
        <StyledPokedex>
          <PokeContainer />
        </StyledPokedex>
      </SWRConfig>
    </>
  );
}

export default App;
