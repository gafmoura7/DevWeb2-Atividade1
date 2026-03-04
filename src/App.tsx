import type { CSSProperties } from "react";
import { LetterProvider } from "./contexts/Ctx";
import Input from "./componets/Input";
import Display from "./componets/Dsiplay";

export default function App() {
  return (
    <LetterProvider>
      <div style={wrapperSld}>
        <div style={cardSld}>
          <Input />
          <Display />
        </div>
      </div>
    </LetterProvider>
  );
}

const wrapperSld: CSSProperties = {
  minHeight: "100vh",
  backgroundColor: "#2b2b2b",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "'Segoe UI', sans-serif",
};

const cardSld: CSSProperties = {
  backgroundColor: "#1e1e1e",
  border: "2px solid #3a3a3a",
  borderRadius: "12px",
  padding: "32px 28px",
  width: "100%",
  maxWidth: "420px",
};