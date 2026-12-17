import { NavLink } from "react-router";
import { category_items } from "../../../data/data";
import { ArrowUpRight } from "lucide-react";

export default function Category() {
  return (
    <section className="mt-18 px-4 text-xl mb-4">
      <h2 className="text-center font-bold">Shop By Category</h2>

      <ul className="grid grid-cols-2 items-center gap-4">
        {category_items.map((item) => (
          <li key={item.id} className="flex flex-col items-center">
            <img
              src={item.img}
              alt={item.alt}
              width="150"
              height="150"
              loading="lazy"
            />

            <p className="mb-4 text-sm">{item.name}</p>

            <NavLink
              to="/products"
              className="text-sm rounded-2xl flex gap-2 items-center"
            >
              <span>{item.description}</span>
              <span>
                <ArrowUpRight size={20} />
              </span>
            </NavLink>

            <span
              aria-hidden="true"
              className="mt-2 w-36 border-t border-dashed border-current"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* sneakers
heels
sandals
boots
formal shoem 
*/
