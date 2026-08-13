import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Waitlist = () => {
  return (
    <div className="max-w-7xl mx-auto text-white pb-20">
      <div className="border border-white/10 rounded-xl py-24 sm:py-32 relative backdrop-blur-sm overflow-hidden">
      <div className="z-10">

        <h2 className="text-5xl sm:text-6xl text-center font-bold tracking-tight">
          AI-driven SEO <br /> for everyone.
        </h2>

        <div className="relative max-w-80 lg:max-w-sm mx-auto my-6">
          <Input
            type="email"
            placeholder="Your email"
            className="p-5 pr-28 rounded-lg bg-black/40 border-white/20 text-white placeholder:text-gray-400 focus-visible:ring-1"
          />
          <Button
            variant="outline"
            className="absolute right-1 top-1 bottom-1 text-black bg-white hover:bg-gray-200 border-none px-4 rounded-md h-auto"
          >
            Join waitlist
          </Button>
        </div>

        <div className="flex items-center justify-center space-x-3 text-gray-400 text-sm">
          <p>No credit card required</p>
          <span>•</span>
          <p>7-days free trial</p>
        </div>
      </div>
      <div className="bg-[#622A9A] blur-[120px] rounded-full opacity-70 w-150 h-80 absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none overflow-hidden" />
      </div>
    </div>
  );
};

export default Waitlist;
