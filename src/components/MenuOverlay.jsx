import { Link } from "react-router-dom";

function MenuOverlay({ isOpen, setIsOpen }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#F8F5F0] flex flex-col p-8">
      
      <div className="flex justify-between items-center mb-16">
        <h1 className="text-2xl tracking-[0.3em]">
          ELOWVE
        </h1>

        <button
          onClick={() => setIsOpen(false)}
          className="text-2xl"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-col gap-6 text-4xl font-light">

        <Link to="/women" onClick={() => setIsOpen(false)}>
          Women
        </Link>

        <Link to="/men" onClick={() => setIsOpen(false)}>
          Men
        </Link>

        <Link to="/curate-a-look" onClick={() => setIsOpen(false)}>
          Curate a Look
        </Link>

        <Link to="/lookbook" onClick={() => setIsOpen(false)}>
          Lookbook
        </Link>

        <Link to="/about" onClick={() => setIsOpen(false)}>
          About
        </Link>

        <Link to="/contact" onClick={() => setIsOpen(false)}>
          Contact
        </Link>

      </div>
    </div>
  );
}

export default MenuOverlay;