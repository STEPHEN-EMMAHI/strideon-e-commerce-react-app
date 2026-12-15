import { useEffect, useState } from "react";

export default function Testimonials() {
  const [customers, setCustomer] = useState([]);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchCustomerTestimonials = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("https://randomuser.me/api?results=3", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Failed to load avatars");
        const data = await response.json();
        console.log(data);
        setCustomer(data.results);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    fetchCustomerTestimonials();
  }, []);

  return (
    <section className="mt-16 px-4 text-xl mb-4">
      <h2 className="text-center">Customer Testimonials</h2>

      <ul className="grid grid-cols-3 py-8 gap-4">
        {customers.map((customer, index) => {
          return (
            <li
              className="flex flex-col items-center gap-3 border rounded-2xl p-3 bg-amber-50"
              key={customer.id.value}
            >
              <img
                src={customer.picture.medium}
                alt=""
                className="rounded-full"
              />
              <h4>{customer.name.first}</h4>
              <p>
                {index === 0 && "Honest Reviews"}
                {index === 1 && "Honest Reviews"}
                {index === 2 && "Honest Reviews"}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
