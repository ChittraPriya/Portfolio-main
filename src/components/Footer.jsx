import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { CONTACT, WHATSAPP_URL } from "../data/site";

const Footer = () => {
  return (
    <footer className="mt-10 bg-gray-100 py-8 text-gray-700 dark:bg-gray-900 dark:text-gray-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm">© {new Date().getFullYear()} {CONTACT.name}. All rights reserved.</p>
          <p className="mt-1 text-sm opacity-80">Full Stack Developer | Open to full-time opportunities</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm transition hover:border-orange-400 hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-gray-700"
          >
            <Mail className="h-4 w-4 text-orange-500" aria-hidden="true" />
            Email
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1ebe57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            Schedule a Call
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-md p-2 transition hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            <FaGithub className="h-5 w-5" />
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-md p-2 transition hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">
            <FaLinkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
