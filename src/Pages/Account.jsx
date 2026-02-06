import { Link } from "react-router-dom";
const PRODUCTS = [
  { id: "p1", title: "Product1" },
  { id: "p2", title: "Product2" },
];
export default function Account() {
  return (
    <>
      <h2>Accounts</h2>
      <ul>
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            <Link to={`/account/${product.id}`}>{product.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
