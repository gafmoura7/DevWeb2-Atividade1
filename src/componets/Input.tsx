import { useContext, type CSSProperties } from "react";
import { LetterContext, type ContextProps } from "../contexts/Ctx";

export default function Input() {
  const { entrada, setEntrada } = useContext(LetterContext) as ContextProps;

  return (
    <input
      style={inputSld}
      type="text"
      placeholder="Entre com os números separados por espaço"
      value={entrada}
      onChange={(e) => setEntrada(e.target.value)}
    />
  );
}

const inputSld: CSSProperties = {
  width: "100%",
  backgroundColor: "#ffffff",
  border: "1.5px solid #0a0a0a",
  borderRadius: "6px",
  padding: "10px 14px",
  color: "#000000",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  marginBottom: "24px",
};