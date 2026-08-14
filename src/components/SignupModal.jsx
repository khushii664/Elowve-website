import { useEffect, useState } from "react";

function SignupModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem("elowve-modal");

    if (!hasSeenModal) {
      setIsOpen(true);
    }
  }, []);

  const closeModal = () => {
    sessionStorage.setItem("elowve-modal", "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">

      <div className="bg-[#F8F5F0] w-full max-w-md p-8 relative">

        <button
          onClick={closeModal}
          className="absolute right-6 top-5 text-lg"
        >
          ✕
        </button>

        <h2 className="text-2xl mb-4 tracking-wide">
          Join ELOWVÉ
        </h2>

        <p className="text-sm text-gray-600 mb-8 leading-relaxed">
          Be the first to discover new collections,
          styling stories, and curated experiences.
        </p>

        <form className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Name"
            className="border border-gray-300 px-4 py-3 outline-none bg-transparent"
          />

          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 px-4 py-3 outline-none bg-transparent"
          />

          <button
            type="submit"
            className="bg-black text-white py-3 mt-2"
          >
            Join
          </button>

        </form>

      </div>
    </div>
  );
}

export default SignupModal;