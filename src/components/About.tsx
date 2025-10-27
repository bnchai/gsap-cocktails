const About = () => {
  return (
    <section
      id="about"
      className="min-h-dvh py-32 md:py-40 mx-auto px-10 container"
    >
      <div className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 max-w-lg">
          <div className="mb-8 py-2 px-4 w-fit bg-white text-black rounded-full tracking-tight">
            Best Cocktails
          </div>
          <h2 className="text-4xl lg:text-5xl tracking-wide font-semibold font-serif leading-tight">
            Where every detail matters -from muddle to garnish
          </h2>
        </div>
        <div className="space-y-4 lg:col-span-4 flex flex-col">
          <p className="text-lg text-gray-200 flex-1">
            Every cocktail we serve is a reflection of our obsession with detail
            — from the first muddle to the final garnish. That care is what
            turns a simple drink into something truly memorable.
          </p>
          <div className="font-bold text-2xl">
            <span className="text-5xl text-primary">4.5</span> / 5
          </div>
          <p className="text-sm text-gray-200 font-light">
            More than +12000 customers
          </p>
        </div>
      </div>

      {/* Images */}
      <div className="space-y-4 bg-noisy">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 max-lg:gap-x-0 lg:aspect-[4]">
          <img
            src="/images/abt1.png"
            alt="grid-img-1"
            className="grid-image max-lg:aspect-[2] opacity-70"
          />
          <img
            src="/images/abt2.png"
            alt="grid-img-2"
            className="grid-image max-lg:aspect-[2] col-span-2 opacity-80"
          />
          <img
            src="/images/abt3.png"
            alt="grid-img-3"
            className="grid-image max-lg:aspect-[2] opacity-70"
          />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 max-lg:gap-x-0 lg:aspect-[4]">
          <img
            src="/images/abt4.png"
            alt="grid-img-4"
            className="grid-image lg:col-span-8 max-lg:aspect-[2] opacity-70"
          />
          <img
            src="/images/abt5.png"
            alt="grid-img-5"
            className="grid-image lg:col-span-4 max-lg:aspect-[2] opacity-70"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
