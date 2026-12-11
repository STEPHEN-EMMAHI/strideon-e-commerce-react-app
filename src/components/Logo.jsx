import { Link } from "react-router";

export default function Logo() {
  return (
    <div>
      <Link to={`/`} className="text-xl">
        Strideon
      </Link>
    </div>
  );
}
