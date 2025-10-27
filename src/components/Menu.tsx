import { useState } from 'react';
import { menuLists } from '../constants';

const Menu = () => {
  const [menuIndex, setMenuIndex] = useState(0);

  const product = menuLists[menuIndex];
  const totalMenu = menuLists.length;
  const prevMenu = menuLists.at((menuIndex - 1) % totalMenu);
  const nextMenu = menuLists.at((menuIndex + 1) % totalMenu);

  const goToMenu = (index: number) => {
    setMenuIndex((index + totalMenu) % totalMenu);
  };

  return (
    <section className="relative mx-auto container min-h-dvh pt-32 px-4">
      {/* Menu tabs */}
      <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2">
        {menuLists.map((item, index) => (
          <button
            key={item.id}
            className={`py-2.5 border-b border-gray-500 cursor-pointer text-base md:text-lg lg:text-xl font-serif font-bold text-gray-500 hover:text-gray-200 ${
              index === menuIndex &&
              'text-primary border-primary hover:text-primary'
            }`}
            onClick={() => goToMenu(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {/* Menu Image */}
      <div className="relative h-[60vh] bg-radial-sm">
        <img
          src={product.image}
          alt={product.name}
          className="size-full object-contain"
        />
        {/* Menu Arrows */}
        <div className="absolute z-10 bottom-1/2 -mb-12 w-full">
          <button
            onClick={() => goToMenu(menuIndex - 1)}
            className="absolute left-0 bottom-0 text-left text-2xl font-serif font-bold max-w-36 cursor-pointer bg-black/40 rounded-2xl"
          >
            <span className="max-md:hidden">{prevMenu?.name}</span>
            <img
              src="/images/left-arrow.png"
              alt="left-arrow"
              className="mt-4"
            />
          </button>
          <button
            onClick={() => goToMenu(menuIndex + 1)}
            className="absolute right-0 bottom-0 text-right text-2xl font-serif font-bold max-w-36 cursor-pointer bg-black/40 rounded-2xl"
          >
            <span className="max-md:hidden">{nextMenu?.name}</span>
            <img
              src="/images/right-arrow.png"
              alt="right-arrow"
              className="mt-4 ml-auto"
            />
          </button>
        </div>
      </div>
      {/* Menu Content */}
      <div className="md:absolute left-0 bottom-16 w-full md:px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="p-2 bg-black/40 rounded-2xl">
          <p className="mb-2 md:text-xl">Recipe for</p>
          <h2 className="text-primary font-serif font-bold text-2xl md:text-5xl leading-tight">
            {product.name}
          </h2>
        </div>
        <div className="p-2 bg-black/40 rounded-2xl max-w-md">
          <h3 className="mb-2.5 md:mb-4 text-xl md:text-3xl lg:text-5xl font-medium">
            {product.title}
          </h3>
          <p className="text-lg md:text-xl text-gray-200">
            {product.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
