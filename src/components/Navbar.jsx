import { useState } from "react";
import { Link } from "react-router-dom";
import MenuOverlay from "./MenuOverlay";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 bg-[#F8F5F0]/80 backdrop-blur-sm">

        <div className="flex justify-between items-center px-6 py-5">

          <Link
            to="/"
            className="tracking-[0.35em] text-lg"
          >
           ELOWVÉ
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            className="text-2xl"
          >
            ☰
          </button>

        </div>

      </nav>

      <MenuOverlay
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </>
  );
}

export default Navbar;