const Testimonials = () => {
  return (
    <div className="2xl:max-w-7xl lg:max-w-5xl max-w-xs mx-auto text-white py-30">
      <div className="text-center space-y-5 mb-20">
        <h2 className="text-6xl">Our clients</h2>
        <p className="lg:text-xl text-lg">
          Hear firsthand how our solutions have <br /> boosted online success
          for users like you.
        </p>
      </div>

      <div className="relative pt-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-20">
          <div className="relative">
            <div className="absolute top-0 h-px w-90 -left-1/3 lg:-left-1/2 bg-linear-to-r from-transparent via-gray-300 to-transparent" />
            <div className="absolute left-0 -top-1/2 h-100 w-px bg-linear-to-b from-transparent via-gray-300 to-transparent" />
            <img src="/src/assets/Avatar.png" alt="" />
            <div className="absolute right-0 -top-1/2 h-100 w-px bg-linear-to-b from-transparent via-gray-300 to-transparent" />     
            <div className="absolute bottom-0 h-px w-90 -left-1/3 lg:-left-1/2 bg-linear-to-r from-transparent via-gray-300 to-transparent" />
            <div className="bg-[#622A9A] blur-3xl mx-auto opacity-50 w-80 h-50 absolute top-0 -left-10 z-0" />
          </div>
          <div className="max-w-md">
            <p className="max-w-70 text-xl mb-4">
              ”This product has completely transformed how I manage my projects
              and deadlines”
            </p>
            <h3>Talia Taylor</h3>
            <span className="font-light text-sm text-gray-400">
              Digital Marketing Director @ Quantum
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
