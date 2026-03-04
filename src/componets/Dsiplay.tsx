import { useContext, type CSSProperties } from "react";
import { LetterContext, type ContextProps } from "../contexts/Ctx";
import Ball from "./Ball";

export default function Display() {
  const { entrada } = useContext(LetterContext) as ContextProps;

  const numbers = entrada
    .trim()
    .split(/\s+/)
    .filter((n) => n !== "" && !isNaN(Number(n)))
    .slice(0, 6);

  const isEmpty = entrada.trim() === "" || numbers.length === 0;

  return (
    <div style={containerSld}>
      {isEmpty
        ? <span style={emptyLabelSld}>Sem entrada</span>
        : numbers.map((item, index) => (
            <Ball key={index} index={index} value={item} />
          ))
      }
    </div>
  );
}

const containerSld: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "10px",
  marginTop: "4px",
  minHeight: "52px",
  alignItems: "center",
};

const emptyLabelSld: CSSProperties = {
  color: "#ffffff",
  fontSize: "15px",
  fontWeight: "500",
  textAlign: "center",
  border: "1.5px solid #ffffff",
  borderRadius: "6px",
  padding: "10px 14px",
  width: "100%",
  boxSizing: "border-box",
};