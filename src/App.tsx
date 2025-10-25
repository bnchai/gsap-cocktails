import About from './components/About';
import Cocktails from './components/Cocktails';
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
      </main>
    </>
  );
};
export default App;
