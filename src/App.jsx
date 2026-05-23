import "./styles/global.css";
import Navbar   from "./components/layout/Navbar";
import Footer   from "./components/layout/Footer";
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <div style={{ background: "#04091a", color: "#fff", overflowX: "hidden" }}>
      <Navbar />
      <main>
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}
