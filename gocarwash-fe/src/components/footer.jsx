import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold tracking-wide">FreshWash</h2>
          <p className="text-white/80 text-sm leading-relaxed">
            Layanan cuci kendaraan modern dengan teknologi terbaru, hasil terbaik, dan kemudahan reservasi online kapan
            saja.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
              <Instagram size={20} />
            </a>
            <a
              href="mailto:freshwash@example.com"
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Menu</h3>
          <ul className="space-y-2 text-white/80">
            <li>
              <Link to="/" className="hover:text-white transition">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-white transition">
                Layanan
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        {/* <div>
          <h3 className="text-lg font-semibold mb-4">Layanan</h3>
          <ul className="space-y-2 text-white/80">
            <li>Cuci Premium</li>
            <li>Detailing Interior</li>
            <li>Snow Foam</li>
            <li>Engine Cleaning</li>
          </ul>
        </div> */}

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Kontak Kami</h3>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-start gap-3">
              <MapPin size={20} />
              <span>Jl. Pramuka 155-158, Kongsen, Purwokerto Selatan</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} />
              <span>gocarwash.pwt@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* bottom line */}
      <div className="border-t border-white/20 mt-10 pt-5 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} FreshWash. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
