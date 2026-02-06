import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Hello</h1>
      <button onClick={() => navigate("/account")}> Click Me.</button>
    </>
  );
}
