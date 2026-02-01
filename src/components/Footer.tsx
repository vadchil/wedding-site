import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-accent text-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* About */}
          <div>
            <h4 className="font-elegant text-xl mb-4">Siti & Ahmad</h4>
            <p className="text-gray-200 font-sans text-sm leading-relaxed">
              Mengundang Anda berbagi kebahagiaan di hari istimewa kami
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-elegant text-xl mb-4">Navigasi</h4>
            <ul className="space-y-2 font-sans text-sm">
              <li>
                <a
                  href="#hero"
                  className="text-gray-200 hover:text-primary transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#couple"
                  className="text-gray-200 hover:text-primary transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="text-gray-200 hover:text-primary transition-colors"
                >
                  Jadwal Acara
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-gray-200 hover:text-primary transition-colors"
                >
                  Galeri
                </a>
              </li>
              <li>
                <a
                  href="#rsvp"
                  className="text-gray-200 hover:text-primary transition-colors"
                >
                  RSVP
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-elegant text-xl mb-4">Follow Kami</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-200 hover:text-primary transition-colors transform hover:scale-110"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="#"
                className="text-gray-200 hover:text-primary transition-colors transform hover:scale-110"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="#"
                className="text-gray-200 hover:text-primary transition-colors transform hover:scale-110"
              >
                <FaTwitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary border-opacity-30 pt-8">
          <p className="text-center text-gray-200 font-sans text-sm">
            © {currentYear} Siti & Ahmad Wedding. All rights reserved.
          </p>
          <p className="text-center text-gray-300 font-sans text-xs mt-2">
            Made with ❤️ using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
