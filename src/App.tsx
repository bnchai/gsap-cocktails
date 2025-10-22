import About from './components/About';
import Cocktails from './components/Cocktails';
import Mojito from './components/Mojito';
import NavBar from './components/NavBar';

const App = () => {
  return (
    <>
      <NavBar />
      <main>
        <Mojito />
        <Cocktails />
        <About />
      </main>
    </>
  );
};
export default App;
