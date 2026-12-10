import { Link } from "react-router";

export default function ShopCollectionBtn({ children, classname }) {
  return (
    <Link to={`/products`} className={classname}>
      {children}
    </Link>
  );
}
