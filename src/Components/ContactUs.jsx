import bgVideo from "../assets/bg_video/bg_video.mp4";
const ContactUs = () => {
  console.log(bgVideo);
  return (
    <div className="w-full h-screen relative ">
      <video
        src={bgVideo}
        autoPlay
        loop
        muted
        className="w-full h-screen  object-cover"
      ></video>

      {/* Overlay  */}
      <div className="absolute top-0 left-0 w-full h-screen bg-black opacity-40"></div>

      <div className="absolute top-0 left-0 w-full h-screen text-white flex justify-center ">
        <div className="mt-5 lg:mt-10">
          <h1 data-aos='zoom-in' className="dark:text-white py-10 md:py-10 lg:py-10 text-center text-3xl md:text-5xl lg:text-7xl text-[#00A4EF]">
            Contact Us
          </h1>
          <div data-aos='zoom-out' className="dark:bg-slate-800 dark:text-white p-2 md:p-5 lg:p-10  bg-[#00A4EF]  opacity-80 rounded-md  flex flex-col md:flex-row lg:flex-row justify-center  items-center md:gap-5 lg:gap-10  ">


            <div className="w-2/3 border  mb-2 px-2 py-2 rounded-lg ">
              <form className="space-y-2 lg:space-y-5 ">
                <input
                  type="text"
                  className="outline-none border-b-2  w-full md:h-10 text-center"
                  placeholder="Your Name"
                />{" "}
                <br />
                <input
                  type="text"
                  className="outline-none border-b-2  w-full md:h-10 text-center"
                  placeholder="Your Email"
                />
                <br />
                <textarea
                  className="w-full outline-none border-b-2 text-center"
                  name=""
                  id=""
                  cols="21"
                  rows="5"
                  placeholder="Tell us your Journey in Automotive Zone"
                ></textarea>
                <br />
                <button type="submit" className="border border-white btn w-full text-white bg-[#00A4EF]">
                  Send
                </button>
              </form>
            </div>


            <div className=" lg:w-1/2 lg:pr-10 ">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118076.69070917247!2d91.73663601158944!3d22.357533369474613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd8a64095dfd3%3A0x5015cc5bcb6905d9!2sChattogram!5e0!3m2!1sen!2sbd!4v1708689871449!5m2!1sen!2sbd"
                width="300"
                height="200"
                style={{ border: "0"}}
                allowfullscreen="true"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
