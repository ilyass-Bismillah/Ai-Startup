import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cards = [
  {
    title: "Pricing",
    price: "$29/mo",
    list: [
      { lisTitle: "Keyword optimization", icon: Check },
      { lisTitle: "Automated meta tags", icon: Check },
      { lisTitle: "SEO monitoring", icon: Check },
      { lisTitle: "Monthly reports", icon: Check },
    ],
  },
  {
    title: "Pro",
    price: "$79/mo",
    list: [
      { lisTitle: "Keyword optimization", icon: Check },
      { lisTitle: "Automated meta tags", icon: Check },
      { lisTitle: "SEO monitoring", icon: Check },
      { lisTitle: "Monthly reports", icon: Check },
      { lisTitle: "Content suggestions", icon: Check },
      { lisTitle: "Link optimization", icon: Check },
    ],
  },
  {
    title: "Business",
    price: "$149/mo",
    list: [
      { lisTitle: "Keyword optimization", icon: Check },
      { lisTitle: "Automated meta tags", icon: Check },
      { lisTitle: "SEO monitoring", icon: Check },
      { lisTitle: "Monthly reports", icon: Check },
      { lisTitle: "Content suggestions", icon: Check },
      { lisTitle: "Link optimization", icon: Check },
      { lisTitle: "Multi-user access", icon: Check },
      { lisTitle: "API integration", icon: Check },
    ],
  },
];

const Pricing = () => {
  return (
    <div className="max-w-7xl mx-auto text-white py-30">
      <div className="text-center space-y-5 mb-20">
        <h2 className="text-6xl">Pricing</h2>
        <p className="text-xl">
          Choose the right plan to meet your SEO <br /> needs and start
          optimizing today.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 max-w-5xl mx-auto p-4 bg-black text-white">
        {cards.map((card, index) => {
          const isPro = card.title === "Pro";

          return (
            <Card
              key={index}
              className={`relative flex flex-col justify-between border rounded-2xl p-6 bg-zinc-950/80 backdrop-blur-sm transition-all duration-300 ${
                isPro
                  ? "border-purple-500/80 shadow-[0_0_25px_rgba(168,85,247,0.2)]"
                  : "border-zinc-800 hover:border-zinc-700"
              }`}
            >
              <div>
                <CardHeader className="p-0 pb-6 border-b border-zinc-800/80">
                  <CardTitle className="text-xl font-semibold flex items-center gap-1.5 text-white">
                    {isPro && (
                      <span className="text-purple-400 text-sm">✦</span>
                    )}
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-zinc-400 text-sm mt-1">
                    {card.price}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 pt-6">
                  <ul className="space-y-3.5">
                    {card.list.map((listItem, listIndex) => {
                      const IconComponent = listItem.icon;

                      return (
                        <li
                          key={listIndex}
                          className="flex items-center gap-3 text-sm text-zinc-300"
                        >
                          <IconComponent className="size-4 shrink-0 text-zinc-400" />
                          <span>{listItem.lisTitle}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </div>

              <CardFooter className="p-0 pt-8 mt-auto">
                <Button
                  size="sm"
                  className={`w-full py-5 rounded-xl font-medium transition-all ${
                    isPro
                      ? "bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/40"
                      : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800"
                  }`}
                >
                  Join waitlist
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Pricing;
