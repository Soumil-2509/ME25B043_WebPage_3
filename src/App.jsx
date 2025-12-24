import Header from "./components/Header";
import Profile from "./components/Profile";
import About from "./components/About";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";
import Weather from "./components/Weather";
import Map from "./components/Map";

function App() {
  return (
    <>
      <Header />
      <Profile />
      <About />
      <Hobbies />
      <Contact />

      {/* Dashboard Section */}
      <div className="dashboard">
        <Weather />
        <Map />
      </div>
    </>
  );
}

export default App;
