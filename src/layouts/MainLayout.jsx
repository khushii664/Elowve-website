import Navbar from "../components/Navbar";
import SignupModal from "../components/SignupModal";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F8F5F0] text-black">

      <SignupModal />

      <Navbar />

      {children}

    </div>
  );
}

export default MainLayout;