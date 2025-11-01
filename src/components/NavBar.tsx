import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

const NavBar = () => {
  const links: { label: string; href: string }[] = [
    {
      label: 'Cocktails',
      href: '#cocktails',
    },
    {
      label: 'About Us',
      href: '#about',
    },
    {
      label: 'The Art',
      href: '#art',
    },
    {
      label: 'Contact',
      href: '#contact',
    },
  ];

  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'bottom top',
        toggleActions: 'play none none reverse',
      },
    });

    tl.to(containerRef.current, {
      background: '#0005',
      backdropFilter: 'blur(10px)',
      duration: 1,
      ease: 'power1.inOut',
    });
  });

  return (
    <nav
      className="fixed z-50 top-0 w-full py-4 px-6 bg-black/30"
      ref={containerRef}
    >
      <div className="mx-auto flex max-md:flex-col items-center justify-center md:justify-between gap-4 container">
        {/* logo */}
        <a
          href="#mojito"
          className="flex items-center gap-4 text-2xl font-semibold tracking-wide"
        >
          <img src="/images/logo.png" alt="logo" />
          <p>Velvet Pour</p>
        </a>

        {/* links */}
        <ul className="flex items-center gap-6 lg:gap-12 tracking-wider text-sm md:text-base">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
export default NavBar;
