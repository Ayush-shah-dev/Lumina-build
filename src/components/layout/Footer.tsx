import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-steel text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold text-xl">BM</span>
              </div>
              <span className="text-xl font-bold">BuildMaster</span>
            </div>
            <p className="text-steel-light text-sm">
              Your trusted partner in premium building materials for over 20 years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-steel-light hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-steel-light hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-steel-light hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-steel-light hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-steel-light">
              <li>Cement & Concrete</li>
              <li>Steel & TMT Bars</li>
              <li>Tiles & Flooring</li>
              <li>Hardware Tools</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-steel-light">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-steel-light">
                <Mail size={16} />
                <span>info@buildmaster.com</span>
              </li>
              <li className="flex items-center gap-2 text-steel-light">
                <MapPin size={16} />
                <span>123 Construction Ave, Building City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-steel-light/20 mt-8 pt-8 text-center text-sm text-steel-light">
          <p>&copy; {new Date().getFullYear()} BuildMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
