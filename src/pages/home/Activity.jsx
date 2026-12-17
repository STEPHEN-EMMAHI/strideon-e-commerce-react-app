import { activity_items } from "../../../data/data";

export default function Activity() {
  return (
    <section className="mt-18 px-4 text-xl mb-4">
      <h2 className="text-center font-bold">Activity</h2>

      <ul>
        {activity_items.map((items) => (
          <li>{items}</li>
        ))}
      </ul>
    </section>
  );
}
