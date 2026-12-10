import { Link } from "react-router";

export default function Button({ children, classname }) {
  return (
    <Link to={`/products`} className={classname}>
      {children}
    </Link>
  );
}
