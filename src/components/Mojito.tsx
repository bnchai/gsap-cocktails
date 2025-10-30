import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';
import { useRef, useState } from 'react';
import { useMediaQuery } from 'react-responsive';

const Mojito = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isMobile = useMediaQuery({ maxWidth: 767 });
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useGSAP(
    () => {
      const titleSplit = SplitText.create('.title-split', {
        type: 'chars',
        charsClass: 'head-text max-md:text-7xl',
      });

      SplitText.create('.content-split', {
        type: 'lines',
        onSplit: (self) => {
          return gsap.from(self.lines, {
            yPercent: 100,
            opacity: 0,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 1,
            onComplete: () => self.revert(),
          });
        },
      });

      gsap.from(titleSplit.chars, {
        duration: 1.8,
        yPercent: 100,
        ease: 'expo.out',
        stagger: 0.06,
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
        .to('.left-leaf', { y: -200 }, 0)
        .to('.right-leaf', { y: 200 }, 0);
    },
    {
      scope: containerRef,
    }
  );

  // Video Animation
  useGSAP(
    (_, contextSafe) => {
      const video = videoRef.current;
      if (!video) return;

      const videoTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#mojito-video',
          start: 'top top',
          end: isMobile ? '120% top' : 'bottom top',
          scrub: true,
          pin: true,
        },
      });

      const videoAnimation = contextSafe!(() => {
        videoTl.to(video, {
          currentTime: video.duration,
          opacity: 0.5,
        });
      });

      if (!isVideoLoaded) {
        video.onloadedmetadata = () => {
          videoAnimation();
          setIsVideoLoaded(true);
        };
        return;
      }

      videoAnimation();
    },
    {
      dependencies: [isMobile],
      revertOnUpdate: true,
    }
  );

  return (
    <>
      <section
        id="mojito"
        className="relative min-h-dvh pt-40 md:pt-28 bg-noisy"
        ref={containerRef}
      >
        <h1 className="title-split head-text max-md:text-7xl">MOJITO</h1>
        {/* content */}
        <div className="absolute md:top-[30vh] lg:top-auto lg:bottom-24 w-full z-10">
          <div className="container my-6 mx-auto md:my-0 px-6 flex flex-col lg:flex-row justify-center items-center lg:justify-between gap-10">
            <div className="content-split hidden md:block max-w-xs">
              <p className="mb-3">Cool. Crisp. Classic.</p>
              <p className="text-center lg:text-left text-5xl font-medium text-primary leading-tight tracking-wide">
                Sip the Spirit <br />
                of Summer
              </p>
            </div>
            <div className="content-split w-full md:w-2xs">
              <p className="text-lg">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <div className="mt-5">
                <a
                  href="#cocktails"
                  className="text-lg font-semibold opacity-80 hover:text-amber-200/90"
                >
                  View cocktails
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* left leaf  */}
        <img
          src="/images/hero-left-leaf.png"
          alt="left-leaf"
          className="left-leaf absolute -bottom-20 md:bottom-auto md:top-24 xl:top-36 2xl:top-52 w-1/3 md:w-fit"
        />
        {/* right leaf */}
        <img
          src="/images/hero-right-leaf.png"
          alt="right-leaf"
          className="right-leaf absolute right-0 top-1/2 xl:top-0 w-24 md:w-fit"
        />
      </section>
      <div className="absolute inset-0 -z-20">
        <div id="mojito-video" className="absolute bottom-0 size-full">
          <video
            ref={videoRef}
            src="/videos/mojito.mp4"
            muted
            playsInline
            preload="auto"
            className="absolute bottom-0 h-1/2 md:h-[80%] w-full object-bottom object-cover md:object-contain"
          />
        </div>
      </div>
    </>
  );
};
export default Mojito;
