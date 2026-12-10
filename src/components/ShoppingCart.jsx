import { Link } from "react-router";

export default function ShoppingCart() {
  return (
    <div>
      <Link to={`/cart`}>Cart {0}</Link>
    </div>
  );
}
