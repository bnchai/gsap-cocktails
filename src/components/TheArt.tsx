import { featureLists, goodLists } from '../constants';

const TheArt = () => {
  return (
    <section id="art" className="relative min-h-dvh mt-20 bg-radial-sm">
      <h2 className="head-text pt-20 opacity-50 tracking-wider max-md:text-6xl">
        The ART
      </h2>
      <div className="absolute top-0 md:abs-center w-full h-[50vh] md:w-[60vw]">
        <img
          src="/images/under-img.jpg"
          alt="cocktail"
          className="masked-img size-full object-contain rounded-3xl"
        />
      </div>
      <div className="relative container mt-48 md:mt-20 mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between">
        <ul className="space-y-3 max-md:bg-black/40 p-4 rounded-2xl">
          {goodLists.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <img src="/images/check.png" alt="check" />
              <p className="md:text-lg text-gray-200">{item}</p>
            </li>
          ))}
        </ul>
        <ul className="space-y-3 max-md:bg-black/40 p-4 rounded-2xl">
          {featureLists.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <img src="/images/check.png" alt="check" />
              <p className="mg:text-lg text-gray-200">{item}</p>
            </li>
          ))}
        </ul>
      </div>

      <h2 className="relative pt-20 text-center text-3xl md:text-4xl font-semibold font-serif">
        Sip-Worthy Perfection
      </h2>

      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 px-6 w-full max-w-md xl:max-w-full">
        <div className="text-center space-y-6">
          <h3 className="flex flex-col xl:flex-row justify-center text-2xl md:text-5xl font-serif xl:gap-2">
            <span>Made with Craft,</span>
            <span>Poured with Passion</span>
          </h3>
          <p className="text-lg">
            This isn’t just a drink. It’s a carefully crafted moment made just
            for you.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TheArt;
