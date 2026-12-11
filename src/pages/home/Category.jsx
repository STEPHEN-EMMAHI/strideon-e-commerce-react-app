import { items } from "../../../data/data";

export default function Category() {
  return (
    <section className="mt-18 px-4 text-xl mb-4">
      <h2 className="text-center">Shop By Category</h2>

      <ul className="grid grid-cols-2 items-center gap-4">
        {items.map((item) => (
          <li key={item.id}>
            <img src={item.img} alt={item.alt} width="150" height="150" />
            <button className="text-sm border p-3 bg-amber-900 text-white rounded-2xl">
              {item.note}
            </button>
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
