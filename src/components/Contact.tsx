import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const Contact = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
        },
        defaults: {
          ease: 'power1.inOut',
        },
      });

      tl.from('h2, h3, p', {
        opacity: 0,
        yPercent: 100,
        stagger: 0.02,
      }).from('.animate-leaf', {
        xPercent: (index) => {
          return index % 2 == 0 ? -25 : 25;
        },
        yPercent: (index) => {
          return index % 2 == 0 ? 25 : -25;
        },
        duration: 1,
      });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <section id="contact" className="relative" ref={containerRef}>
      <div className="min-h-dvh container mx-auto pt-40 pb-16 flex flex-col items-center justify-between gap-6 md:gap-16 text-center bg-radial-sm text-sm md:text-base lg:text-xl text-gray-100">
        <h2 className="text-3xl lg:text-5xl font-serif font-bold text-white">
          Where to Find Us
        </h2>
        <div>
          <h3 className="mb-1 md:mb-4 text-lg font-light text-gray-200">
            VISIT OUR BAR
          </h3>
          <p>456, Raq Blvd. #404, Los Angeles, CA 90210</p>
        </div>
        <div>
          <h3 className="mb-1 md:mb-4 text-lg font-light text-gray-200">
            CONTACT US
          </h3>
          <div className="md:space-y-2">
            <p>(555) 987-6543</p>
            <p>contact@mycocktail.com</p>
          </div>
        </div>
        <div>
          <h3 className="mb-1 md:mb-4 text-lg font-light text-gray-200">
            OPEN EVERY DAY
          </h3>
          <div className="md:space-y-2">
            <p>Mon-Thu : 11:00am - 12am</p>
            <p>Fri : 11:00am - 2am</p>
            <p>Sat : 9:00am - 2am</p>
            <p>Sun : 9:00am - 1am</p>
          </div>
        </div>
        <div>
          <h3 className="mb-2 md:mb-4 text-lg font-light text-gray-200">
            SOCIALS
          </h3>
          <div className="flex items-center justify-center gap-6">
            <a href="#">
              <img src="/images/insta.png" alt="instagram" />
            </a>
            <a href="#">
              <img src="/images/x.png" alt="x" />
            </a>
            <a href="#">
              <img src="/images/fb.png" alt="facebook" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {/* left leaf  */}
        <img
          src="/images/footer-left-leaf.png"
          className="animate-leaf absolute left-0 bottom-0 w-1/3 md:w-fit"
        />
        {/* right leaf */}
        <img
          src="/images/footer-right-leaf.png"
          className="animate-leaf absolute right-0 -top-20 w-1/3 md:w-fit"
        />
      </div>
    </section>
  );
};

export default Contact;
