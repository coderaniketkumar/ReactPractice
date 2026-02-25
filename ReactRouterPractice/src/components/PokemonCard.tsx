import { type FC } from "react";
import { styled } from "styled-components";
const Div = styled.div<{ $color: string }>`
  border: ${({ $color }) => `2px solid ${$color}`};
  &:hover {
    box-shadow: ${({ $color }) => `0 3px 10px ${$color}`};
    cursor: pointer;
  }
`;
type Props = {
  image: string;
  id: number;
  name: string;
  weight: number;
  height: number;
  type: string;
  color: string;
};
const PokemonCard: FC<Props> = ({
  image,
  id,
  name,
  weight,
  height,
  type,
  color,
}) => {
  return (
    <Div $color={color} key={name} className="pokemon">
      <span className="number">{id}</span>
      <span
        className="type-icon"
        title={type}
        style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
      ></span>
      <div className="img-container">
        <img loading="lazy" src={image} alt="${name}" />
      </div>
      <div className="info">
        <h3 className="name">{name[0].toUpperCase() + name.slice(1)}</h3>
        <div className="extra-info">
          <div>
            <small>Weight</small>
            <h5 className="weight">{weight / 10} kg</h5>
          </div>
          <div>
            <small>Height</small>
            <h5 className="height">{height / 10} m</h5>
          </div>
        </div>
        <div className="type-data">
          <small>Type:</small>
          <h5 className="type">{type[0].toUpperCase() + type.slice(1)}</h5>
        </div>
      </div>
    </Div>
  );
};
export default PokemonCard;
