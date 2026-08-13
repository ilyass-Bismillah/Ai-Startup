const Skills = () => {
  return (
    <div className="md:py-30 py-20">
      <p className="lg:text-3xl text-xl lg:max-w-lg max-w-sm mx-auto text-white text-center mb-10">
        Harness the power of AI, making search engine optimization intuitive and
        effective for all skill levels.
      </p>

      <div className="flex flex-col md:flex-row gap-5 2xl:max-w-7xl lg:max-w-5xl md:max-w-3xl max-w-sm mx-auto">
        <div className="flex flex-col border rounded-lg lg:w-3/12 relative lg:py-10">
          <img
            src="/src/assets/Visual.png"
            alt=""
            className="w-70 object-cover mx-auto mb-25 lg:mb-0"
          />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-gray-200 mb-2">SEO goal setting</h3>
            <p className="text-gray-400">
              Helps you set and achieve SEO <br /> goals with guided assistance.
            </p>
          </div>
        </div>
        <div className="lg:w-3/4 relative bg-linear-to-b h-full from-[#000000] to-[#371866] rounded-lg py-10">
          <img
            src="/src/assets/AppWide1.png"
            alt=""
            className="object-contain mx-auto opacity-50"
          />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-gray-200 mb-2">User-friendly dashboard</h3>
            <p className="text-gray-400">
              Perform complex SEO audits and <br /> optimizations with a single
              click.
            </p>
          </div>
        </div>
      </div>

      <div className="flex md:flex-row-reverse flex-col gap-5 2xl:max-w-7xl lg:max-w-5xl md:max-w-3xl max-w-sm mx-auto mt-10">
        <div className="flex flex-col border rounded-lg lg:w-3/12 relative lg:py-10">
          <img
            src="/src/assets/Visual1.png"
            alt=""
            className="w-50 object-cover mx-auto mb-30 lg:mb-0"
          />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-gray-200 mb-2">Smart Keyword Generator</h3>
            <p className="text-gray-400">
              Automatic suggestions and <br /> the best keywords to target.
            </p>
          </div>
        </div>
        <div className="lg:w-3/4 relative bg-linear-to-b h-full from-[#000000] to-[#371866] rounded-lg py-10">
          <img
            src="/src/assets/AppWide2.png"
            alt=""
            className="object-contain mx-auto opacity-50"
          />
          <div className="absolute bottom-10 left-10">
            <h3 className="text-gray-200 mb-2">Visual reports</h3>
            <p className="text-gray-400">
              Visual insights into your <br /> site&apos;s performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
