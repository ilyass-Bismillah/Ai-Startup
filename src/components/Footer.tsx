import { FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="text-white border-t">
      <div className="flex flex-col md:flex-row items-baseline justify-between p-10">
        <div className="flex items-center gap-3">
          <img src="/Logo.png" alt="" />
          <span>AI Startup Kit</span>
        </div>
        <div className="flex flex-col md:flex-row gap-20 py-20 lg:py-0">
          <div className="flex flex-col space-y-7">
            <h4 className="text-lg font-semibold">Product</h4>
            <a className="text-gray-400" href="">
              Features
            </a>
            <a className="text-gray-400" href="">
              Integration
            </a>
            <a className="text-gray-400" href="">
              Updates
            </a>
            <a className="text-gray-400" href="">
              FAQ
            </a>
            <a className="text-gray-400" href="">
              Pricing
            </a>
          </div>
          <div className="flex flex-col space-y-7">
            <h4 className="text-lg font-semibold">Company</h4>
            <a className="text-gray-400" href="">
              About
            </a>
            <a className="text-gray-400" href="">
              Blog
            </a>
            <a className="text-gray-400" href="">
              Careers
            </a>
            <a className="text-gray-400" href="">
              Manifesto
            </a>
            <a className="text-gray-400" href="">
              Press
            </a>
            <a className="text-gray-400" href="">
              Contract
            </a>
          </div>
          <div className="flex flex-col space-y-7">
            <h4 className="text-lg font-semibold">Resources</h4>
            <a className="text-gray-400" href="">
              Examples
            </a>
            <a className="text-gray-400" href="">
              Community
            </a>
            <a className="text-gray-400" href="">
              Guides
            </a>
            <a className="text-gray-400" href="">
              Docs
            </a>
            <a className="text-gray-400" href="">
              Press
            </a>
          </div>
          <div className="flex flex-col space-y-7">
            <h4 className="text-lg font-semibold">Legal</h4>
            <a className="text-gray-400" href="">
              Privacy
            </a>
            <a className="text-gray-400" href="">
              Terms
            </a>
            <a className="text-gray-400" href="">
              Security
            </a>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-10 px-10 pb-10">
        <FaXTwitter className="w-8 h-8" />
        <FaInstagram className="w-8 h-8" />
        <FaYoutube className="w-8 h-8" />
      </div>
    </div>
  );
};

export default Footer;
