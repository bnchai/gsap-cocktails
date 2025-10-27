const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-dvh container mx-auto pt-40 pb-16 flex flex-col items-center justify-between gap-6 md:gap-16 text-center bg-radial-sm text-sm md:text-base lg:text-xl text-gray-100"
    >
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
    </section>
  );
};

export default Contact;
