import facebookIcon from "../../assets/icons/facebook.png";
import instagramIcon from "../../assets/icons/instagram.png";
import tiktokIcon from "../../assets/icons/tiktok.png";
import whatsappIcon from "../../assets/icons/whatsapp.png";

interface FooterProps {
  isDark: boolean;
}

function Footer({ isDark }: FooterProps) {
  return (
    <footer className={`mt-32 py-16 border-t ${isDark ? "border-purple-500/20 bg-black/80" : "border-purple-400/20 bg-gray-800/80"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`text-5xl md:text-6xl font-bold mb-6 ${isDark ? "text-purple-400" : "text-purple-300"}`}>
          SLASH
        </div>
        <div className="flex justify-center gap-8 mb-8">
          <img src={facebookIcon} alt="Facebook" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
          <img src={instagramIcon} alt="Instagram" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
          <img src={tiktokIcon} alt="TikTok" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
          <img src={whatsappIcon} alt="WhatsApp" className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
        </div>
        <p className={isDark ? "text-gray-400 text-lg" : "text-gray-300 text-lg"}>
          Developed by <span className="text-purple-400">AHMED HESHAM</span>
        </p>
        <p className={isDark ? "text-gray-500 text-sm mt-2" : "text-gray-400 text-sm mt-2"}>
          جميع الحقوق محفوظة © 2025
        </p>
      </div>
    </footer>
  );
}

export default Footer;