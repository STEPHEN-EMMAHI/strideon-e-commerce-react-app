import { activity_items } from "../../../data/data";

export default function Activity() {
  return (
    <section className="mt-18 px-4 text-xl mb-4">
      <h2 className="text-center font-bold">Activity</h2>

      <ul className="flex gap-4 overflow-x-auto pb-4 mt-12">
        {activity_items.map((items) => (
          <li key={items.id} className="min-w-80 shrink-0">
            <img
              src={items.img}
              alt={items.alt}
              className="h-96 w-80 object-cover"
              loading="lazy"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
