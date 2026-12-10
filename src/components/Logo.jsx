import { Link } from "react-router";

export default function Logo() {
  return (
    <div>
      <Link to={`/`} className="text-2xl">
        StrideOn
      </Link>
    </div>
  );
}
