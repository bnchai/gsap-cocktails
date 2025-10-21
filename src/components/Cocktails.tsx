import { cocktailLists } from '../constants';

const Cocktails = () => {
  return (
    <section id="cocktails" className="min-h-dvh bg-noisy">
      <div className="container mx-auto pt-40 px-4 flex flex-col md:flex-row justify-between gap-20">
        <div className="md:w-2xs 2xl:w-sm">
          <h2 className="mb-4 text-xl font-semibold">Most popular cocktails</h2>
          <ul className="space-y-8">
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
        <div className="md:w-2xs 2xl:w-sm">
          <h2 className="mb-4 text-xl font-semibold">Most popular cocktails</h2>
          <ul className="space-y-8">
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
    </section>
  );
};

export default Cocktails;
