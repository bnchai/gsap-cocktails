import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { useRef } from 'react';

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
        },
      });

      SplitText.create('.text-animation', {
        type: 'lines',
        onSplit: (self) => {
          const splitTween = gsap.from(self.lines, {
            yPercent: 100,
            opacity: 0,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            onComplete: () => self.revert(),
          });

          // Add to timeline
          tl.add(splitTween, 0);

          return splitTween;
        },
      });

      const images = gsap.utils.toArray<HTMLImageElement>(
        '.image-animation img'
      );

      images.forEach((img) => {
        gsap.from(img, {
          opacity: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: img,
            start: 'top 80%',
            // toggleActions: 'play none none reverse',
          },
        });
      });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <section
      id="about"
      className="min-h-dvh py-32 md:py-40 mx-auto px-10 container"
      ref={containerRef}
    >
      <div className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="text-animation lg:col-span-8 max-w-lg">
          <div className="mb-8 py-2 px-4 w-fit bg-white text-black rounded-full tracking-tight">
            Best Cocktails
          </div>
          <h2 className="text-4xl lg:text-5xl tracking-wide font-semibold font-serif leading-tight">
            Where every detail matters -from muddle to garnish
          </h2>
        </div>
        <div className="lg:col-span-4 flex flex-col">
          <div className="flex-1">
            <p className="text-animation text-lg text-gray-200">
              Every cocktail we serve is a reflection of our obsession with
              detail — from the first muddle to the final garnish. That care is
              what turns a simple drink into something truly memorable.
            </p>
          </div>
          <div className="text-animation">
            <div className="mt-4 font-bold text-2xl">
              <span className="text-5xl text-primary">4.5</span> / 5
            </div>
            <p className="mt-4 text-sm text-gray-200 font-light">
              More than +12000 customers
            </p>
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="image-animation space-y-4 bg-noisy">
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
