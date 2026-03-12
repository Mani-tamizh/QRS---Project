import { ShoppingBag } from "lucide-react";

function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gray-900 rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-white" />
          </div>

          <span
            className="font-black text-lg text-gray-900"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Bliss
          </span>
        </div>

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Bliss. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;