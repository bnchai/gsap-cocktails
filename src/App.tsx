import About from './components/About';
import Cocktails from './components/Cocktails';
import Contact from './components/Contact';
import Menu from './components/Menu';
import Mojito from './components/Mojito';
import NavBar from './components/NavBar';
import TheArt from './components/TheArt';

const App = () => {
  return (
    <>
      <NavBar />
      <main>
        <Mojito />
        <Cocktails />
        <About />
        <TheArt />
        <Menu />
        <Contact />
      </main>
    </>
  );
};
export default App;
