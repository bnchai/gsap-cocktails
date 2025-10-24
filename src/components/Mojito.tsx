const Mojito = () => {
  return (
    <>
      <section
        id="mojito"
        className="relative min-h-dvh pt-40 md:pt-28 bg-noisy"
      >
        <h1 className="head-text max-md:text-7xl">MOJITO</h1>
        {/* content */}
        <div className="absolute md:top-[30vh] lg:top-auto lg:bottom-24 w-full z-10">
          <div className="container my-6 mx-auto md:my-0 px-6 flex flex-col lg:flex-row justify-center items-center lg:justify-between gap-10">
            <div className="hidden md:block max-w-xs">
              <p className="mb-3">Cool. Crisp. Classic.</p>
              <p className="text-center lg:text-left text-5xl font-medium text-primary leading-tight tracking-wide">
                Sip the Spirit <br />
                of Summer
              </p>
            </div>
            <div className="md:max-w-2xs">
              <p className="mb-5 text-lg text-gray-200">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <a
                href="#cocktails"
                className="text-lg font-semibold opacity-80 hover:text-amber-200/90"
              >
                View cocktails
              </a>
            </div>
          </div>
        </div>
        {/* left leaf  */}
        <div className="absolute -left-16 bottom-0 md:bottom-auto md:top-48 xl:top-56 2xl:top-64 w-1/3 md:size-64 aspect-square bg-green-800 rounded-full" />
        {/* right leaf */}
        <div className="absolute right-0 top-1/2 xl:top-36 2xl:top-52 overflow-hidden size-36 md:size-64">
          <div className="ml-20 size-full bg-green-800 rounded-full" />
        </div>
      </section>
      <div className="absolute inset-0 -z-20">
        <div className="absolute bottom-0 h-1/2 md:h-[80%] w-full">
          {/* video */}
          <video
            src="/videos/mojito.mp4"
            muted
            playsInline
            preload="auto"
            className="size-full object-bottom object-cover md:object-contain"
          />
        </div>
      </div>
    </>
  );
};
export default Mojito;
