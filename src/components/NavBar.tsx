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
  return (
    <nav className="fixed top-0 w-full py-4 bg-black/30">
      <div className="mx-auto flex items-center justify-between container">
        {/* logo */}
        <div className="flex items-center gap-4">
          <div className="size-12 bg-red-200 rounded-full" />
          <a href="#mojito" className="text-xl tracking-wide">
            Velvet Pour
          </a>
        </div>

        {/* links */}
        <ul className="flex items-center gap-12 tracking-wider">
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
