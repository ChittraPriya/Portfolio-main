import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "../data/site";

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-24 right-6 z-50 inline-flex items-center justify-center rounded-full bg-[#25D366] p-3 text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1ebe57] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:bottom-24 sm:right-8 sm:p-4"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366] opacity-40 animate-ping motion-reduce:animate-none" aria-hidden="true" />
      <FaWhatsapp className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[9rem] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[9rem] group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
