import type { FC } from "react";
import { styled } from "styled-components";
const Button = styled.button<{ $variant: string }>`
  background-color: ${({ $variant }) =>
    $variant == "outlined" ? "#ff0000" : "none"};
  width: 320px;
  padding: 20px;
  border-radius: 5px;
  border: none;
  outline: none;
  &:hover {
    color: #fff;
  }
  &:active {
    position: relative;
    top: 2px;
  }
  @media (max-width: 480px) {
    width: 160px;
  }
`;
type Props = {
  buttonText: string;
  handleClick: () => void;
};
const StyeledComponentButton: FC<Props> = ({ buttonText, handleClick }) => {
  return (
    <>
      <Button $variant={"outlined"} onClick={handleClick}>
        {buttonText}
      </Button>
    </>
  );
};
export default StyeledComponentButton;
