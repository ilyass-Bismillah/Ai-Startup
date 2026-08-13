import {
  Gauge,
  ChartLine,
  Sparkles,
  ListChecks,
  Target,
  BellRing,
  WandSparkles,
  MousePointerClick,
  Files,
} from "lucide-react";

const content = [
  {
    title: "User-friendly dashboard",
    desc: "Perform complex SEO audits and optimizations with a single click.",
    icon: Gauge,
  },
  {
    title: "Visual reports",
    desc: "Visual insights into your site’s performance.",
    icon: ChartLine,
  },
  {
    title: "Smart Keyword Generator",
    desc: "Automatic suggestions and the best keywords to target.",
    icon: Sparkles,
  },
  {
    title: "Content evaluation",
    desc: "Simple corrections for immediate improvemens.",
    icon: ListChecks,
  },
  {
    title: "SEO goal setting",
    desc: "Helps you set and achieve SEO goals with guided assistance.",
    icon: Target,
  },
  {
    title: "Automated alerts",
    desc: "Automatic notifications about your SEO health, including quick fixes.",
    icon: BellRing,
  },
  {
    title: "Link Optimization Wizard",
    desc: "Guides you through the process of creating and managing links.",
    icon: WandSparkles,
  },
  {
    title: "One-click optimization",
    desc: "Perform complex SEO audits and optimizations with a single click.",
    icon: MousePointerClick,
  },
  {
    title: "Competitor reports",
    desc: "Provides insights into competitors’ keyword strategies and ranking.",
    icon: Files,
  },
];

const Seo = () => {
  return (
    <div className="bg-linear-to-r from-[#190D2E] to-[#020103]">
      <div className="2xl:max-w-7xl lg:max-w-5xl md:max-w-3xl max-w-xs mx-auto py-20">
        <h2 className="lg:text-7xl text-6xl text-white">
          Elevate your <br /> SEO efforts.
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
          {content.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-white max-w-xs space-y-3">
                <div className="flex items-center gap-3 font-bold text-lg">
                  <Icon />
                  <h3>{item.title}</h3>
                </div>
                <p className="font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Seo;
