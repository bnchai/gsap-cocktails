const Mojito = () => {
  return (
    <section id="mojito" className="relative min-h-dvh pt-36 md:pt-28">
      <h1 className="mojito-text">MOJITO</h1>
      {/* content */}
      <div className="my-6 mx-12 md:mt-0 md:mx-auto md:max-w-xs">
        <div className="hidden md:block mb-10 mx-auto w-fit">
          <p className="mb-3">Cool. Crisp. Classic.</p>
          <p className="text-center text-5xl font-medium text-amber-200/90 leading-tight tracking-wide">
            Sip the Spirit <br />
            of Summer
          </p>
        </div>
        <div>
          <p className="mb-5 text-lg text-gray-200">
            Every cocktail on our menu is a blend of premium ingredients,
            creative flair, and timeless recipes <br />— designed to delight
            your senses.
          </p>
          <a
            href="#cocktails"
            className="text-lg font-semibold opacity-80 hover:text-amber-200/90"
          >
            View cocktails
          </a>
        </div>
      </div>
      {/* left leaf  */}
      <div className="absolute -left-16 bottom-0 md:top-48 xl:top-36 2xl:top-52 size-56 bg-red-200 rounded-full" />
      {/* right leaf */}
      <div className="absolute right-0 top-1/2 md:top-auto md:bottom-8 xl:top-36 2xl:top-52 overflow-hidden size-36 md:size-52">
        <div className="ml-20 size-full bg-red-200 rounded-full" />
      </div>
    </section>
  );
};
export default Mojito;
