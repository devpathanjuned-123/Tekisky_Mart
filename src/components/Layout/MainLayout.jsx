import Navbar from "../Navbar";
import SearchBar from "../SearchBar";
import NavigationMenu from "../NavigationMenu";
import Footer from "../Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <SearchBar />
      <NavigationMenu />

      <main className="min-h-screen">
        {children}
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;
