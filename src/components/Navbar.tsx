import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const NavLinks = [
  { label: "Features", href: "/features" },
  { label: "Developers", href: "/developers" },
  { label: "Company", href: "/company" },
  { label: "Blog", href: "/blog" },
  { label: "Changelog", href: "/changelog" },
];
const Navbar = () => {
  
  return (
    <div className="">
      <div className="flex items-center justify-between 2xl:max-w-7xl lg:max-w-5xl mx-auto py-3 md:px-10 lg:px-0 px-5">
        <div>
          <img
            src="/src/assets/Logo.png"
            alt="logo"
            className="w-10 object-cover"
          />
        </div>
        <div className="space-x-5 border rounded-full py-2 px-10 text-gray-400 hidden md:block">
          {NavLinks.map(({ href, label }) => (
            <Link key={label} to={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="border p-1 rounded-lg hidden md:block">
          <Button variant={"purple"}>Join Waitlist</Button>
        </div>
        <Sheet >
          <SheetTrigger className="md:hidden block">
            <Menu className="text-white w-8 h-8" />
          </SheetTrigger>
          <SheetContent className="bg-black backdrop-blur-lg">
            <SheetHeader>
              <SheetTitle>
                <img
                  src="/src/assets/Logo.png"
                  alt="logo"
                  className="w-10 object-cover"
                />
              </SheetTitle>
            </SheetHeader>
            <div className="flex flex-col space-y-5 py-2 px-5 text-gray-400">
              {NavLinks.map(({ href, label }) => (
                <Link key={label} to={href}>
                  {label}
                </Link>
              ))}
            </div>
            <SheetFooter>
              <div className="border p-1 rounded-lg">
                <Button className="w-full" variant={"purple"}>
                  Join Waitlist
                </Button>
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default Navbar;
