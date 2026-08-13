import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <div>
      <div className="2xl:max-w-7xl lg:max-w-5xl md:max-w-lg max-w-xs mx-auto md:py-30 py-20 space-y-5">
        <div className="flex items-center justify-center">
          <p className="text-[#9855FF] inline-flex bg-black py-2 px-5 rounded-full border">
            <span className="bg-[#9855FF] text-black rounded-full py-0.5 px-1.5 text-xs font-bold mr-3">
              NEW
            </span>
            Latest integration just arrived
          </p>
        </div>
        <h1 className="z-50 bg-linear-to-b from-60% from-[#FFFFFF] to-100% to-[#B372CF] bg-clip-text text-transparent md:text-7xl text-6xl font-semibold text-center">
          Boost your <br /> rankings with AI.
        </h1>
        <div className="bg-[#622A9A] blur-3xl opacity-30 w-100 h-100 absolute left-1/2 top-1/2 -translate-1/2 z-0" />
        <p className="text-center text-white text-lg max-w-lg mx-auto z-50">
          Elevate your site&apos;s visibility effortlessly with AI, where smart
          technology meets user-friendly SEO tools.
        </p>
        <div className="flex items-center justify-center z-50">
          <div className="border p-1 rounded-lg inline-flex">
            <Button className="z-50" variant={"outline"}>
              Start for free
            </Button>
          </div>
        </div>
      </div>
      <div className="flex justify-center relative -top-10 px-5">
        <div className="bg-[#622A9A] blur-3xl mx-auto opacity-80 md:w-250 md:h-140 w-100 h-20 absolute -top-10 z-0" />
        <img src="/src/assets/dashboard.png" alt="dashboard" className="z-50" />
      </div>
    </div>
  );
};

export default HeroSection;
