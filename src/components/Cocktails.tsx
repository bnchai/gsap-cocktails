import { cocktailLists } from '../constants';

const Cocktails = () => {
  return (
    <section id="cocktails" className="relative min-h-dvh bg-noisy">
      <div className="container mx-auto pt-40 pb-10 px-4 flex flex-col md:flex-row justify-between gap-16">
        <div className="md:w-2xs 2xl:w-sm z-10">
          <h2 className="mb-4 text-xl font-semibold">Most popular cocktails</h2>
          <ul className="space-y-6">
            {cocktailLists.map((item) => (
              <li key={item.name} className="flex items-center justify-between">
                <div>
                  <p className="text-lg text-primary font-semibold tracking-wide">
                    {item.name}
                  </p>
                  <p className="text-gray-300">
                    {item.country} | {item.detail}
                  </p>
                </div>
                <p className="text-xl font-medium">- {item.price}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:w-2xs 2xl:w-sm z-10">
          <h2 className="mb-4 text-xl font-semibold">Most popular cocktails</h2>
          <ul className="space-y-6">
            {cocktailLists.map((item) => (
              <li key={item.name} className="flex items-center justify-between">
                <div>
                  <p className="text-lg text-primary font-semibold tracking-wide">
                    {item.name}
                  </p>
                  <p className="text-gray-300">
                    {item.country} | {item.detail}
                  </p>
                </div>
                <p className="text-xl font-medium">- {item.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* left leaf  */}
      <div className="absolute -left-16 -top-20 md:top-auto md:-bottom-10 w-1/3 md:size-64 aspect-square bg-green-800 rounded-full" />
      {/* right leaf */}
      <div className="absolute right-0 -top-20 md:top-auto md:-bottom-20 overflow-hidden w-1/3 aspect-square md:size-64">
        <div className="ml-[50%] size-full bg-green-800 rounded-full" />
      </div>
    </section>
  );
};

export default Cocktails;
