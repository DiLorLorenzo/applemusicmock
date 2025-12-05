import Topbar from "./components/Topbar.jsx";
import SidebarDesktop from "./components/SidebarDesktop.jsx";
import Player from "./components/Player.jsx";
import Novita from "./components/Novità.jsx";
import NuoviEpisodi from "./components/NuoviEpisodi.jsx";
import NuoveUscite from "./components/NuoveUscite.jsx";
import Altro from "./components/Altro.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="bg-dark text-light min-vh-100">
      <Topbar />

      <div className="d-md-flex">
        <SidebarDesktop />

        <div className="flex-grow-1 d-flex flex-column">
          <Player />

          <div className="container py-3 flex-grow-1 pb-5">
            <Novita />
            <NuoviEpisodi />
            <NuoveUscite />
            <Altro />
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;
