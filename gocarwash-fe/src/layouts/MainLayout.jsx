import Navbar from "../components/navbar.jsx";
import Footer from "../components/footer.jsx";

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar fixed, jadi beri padding top */}
      <Navbar />

      <main className="flex-1 pt-20">{children}</main>

      <Footer />
    </div>
  );
};

export default MainLayout;
