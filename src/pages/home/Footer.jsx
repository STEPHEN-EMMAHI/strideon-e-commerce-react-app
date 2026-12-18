export default function Footer({ children }) {
  return (
    <footer className="bg-amber-800 px-12 py-18 flex flex-col gap-8 text-white text-sm">
      {children}
    </footer>
  );
}
