import { useGSAP } from '@gsap/react';
import { cocktailLists } from '../constants';
import { useRef } from 'react';
import gsap from 'gsap';

const Cocktails = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 30%',
            end: 'bottom 80%',
            scrub: true,
          },
        })
        .from('.left-leaf', {
          x: -100,
          y: 100,
        })
        .from('.right-leaf', {
          x: 100,
          y: 100,
        });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <section
      id="cocktails"
      className="relative min-h-dvh bg-noisy"
      ref={containerRef}
    >
      <div className="absolute inset-0 overflow-hidden">
        {/* left leaf  */}
        <img
          src="/images/cocktail-left-leaf.png"
          className="left-leaf absolute left-0 -top-20 md:top-auto md:bottom-0 w-1/3 md:w-fit"
        />
        {/* right leaf */}
        <img
          src="/images/cocktail-right-leaf.png"
          className="right-leaf absolute right-0 -top-20 md:top-auto md:bottom-0 w-1/3 md:w-fit"
        />
      </div>

      <div className="container mx-auto pt-40 pb-10 px-4 flex flex-col md:flex-row justify-between gap-16">
        <div className="md:w-2xs 2xl:w-sm z-10">
          <h2 className="mb-6 text-xl font-semibold">Most popular cocktails</h2>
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
          <h2 className="mb-6 text-xl font-semibold">Most popular cocktails</h2>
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
    </section>
  );
};

export default Cocktails;
