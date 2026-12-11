import { Link } from "react-router";

/* lucide react */
import { ShoppingCart } from "lucide-react";

export default function Cart() {
  return (
    <div>
      <Link to={`/cart`} className="inline-flex gap-1">
        <ShoppingCart size={28} color="black" strokeWidth={1.8} />
        <span className="text-amber-700 font-bold">{0}</span>
      </Link>
    </div>
  );
}
