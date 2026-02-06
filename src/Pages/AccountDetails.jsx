import { useParams } from "react-router-dom";

export default function AccountDetails() {
  const params = useParams();
  return <h2>Details of {params.id}</h2>;
}
