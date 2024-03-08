

const AboutUs = () => {
  return (
    <div className="overflow-hidden">
      <div className="  bg-center bg-cover w-full bg-slider-4 bg-fixed  flex flex-col justify-center items-center opacity-90 py-10 lg:py-32">
        <h1 data-aos='flip-right' className="text-3xl md:text-5xl lg:text-7xl text-[#00A4EF] py-10 dark:text-white">
          About Us
        </h1>
        <div data-aos='flip-left' className="flex  gap-6 flex-col md:flex-row w-5/6 lg:w-2/3 dark:bg-slate-800 dark:text-white  bg-[#00A4EF] px-5 lg:px-10 py-5 mb-10 opacity-80 rounded-md">
          {/* About section contents */}
          <div className="text-justify text-white flex items-center text-sm md:text-base lg:text-xl">
            At Automotive Zone, we are your go-to destination for all things
            automotive. Our passion drives us to deliver the latest news,
            reviews, and insights tailored to empower your journey on the road.
            Whether you are a seasoned enthusiast or new to the scene, we
            provide expert analyses, maintenance tips, and more. Join us as we
            explore the dynamic world of vehicles together
          </div>
          <div className="md:mt-10 lg:mt-0">
            <img
              className="rounded-md"
              src="https://i.ibb.co/c6rr17b/pexels-pixabay-358189.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
