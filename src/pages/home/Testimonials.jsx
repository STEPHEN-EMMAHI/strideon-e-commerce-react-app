import { useEffect, useState } from "react";

/* imports from lucide react */
import { LoaderCircle } from "lucide-react";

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

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoaderCircle size={24} className="animate-spin" />
      </div>
    );
  }

  if (error) return <p className="text-center">Testimonials failed to load</p>;

  return (
    <section className="mt-16 px-4 text-xl mb-4">
      <h2 className="text-center">Testimonials</h2>

      <ul className="mx-auto flex w-[70vw] snap-x snap-mandatory gap-4 overflow-x-scroll py-8 [scrollbar-color:#6b7280_#e5e7eb] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-500">
        {customers.map((customer, index) => {
          return (
            <li
              className="flex flex-col items-center gap-3 border-none shadow-md rounded-2xl p-3 bg-[#ebebeb] basis-full shrink-0 snap-start"
              key={index}
            >
              <img
                src={customer.picture.medium}
                alt="A picture of a customer"
                className="rounded-full"
                width="100"
                height="100"
                loading="lazy"
              />
              <p>{customer.name.first}</p>
              <p className="text-sm text-center">
                {index === 0 && (
                  <span>
                    ⭐⭐⭐⭐⭐
                    <em className="block">
                      I enjoyed their great services and the fast delivery
                    </em>
                  </span>
                )}
                {index === 1 && (
                  <span>
                    ⭐⭐⭐⭐
                    <em className="block">
                      Bought one of their shoes last two years and is still
                      serving me well. Obviously one of the best places to buy
                      products
                    </em>
                  </span>
                )}
                {index === 2 && (
                  <span>
                    ⭐⭐⭐⭐⭐
                    <em className="block">
                      Will strongly recommend them to anyone because of their
                      great customer care
                    </em>
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
