import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Send, LoaderCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { CONTACT, WHATSAPP_URL } from "../data/site";

const initialForm = { user_name: "", user_email: "", phone: "", message: "" };

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidPhone = (value) => /^[0-9+()\-\s]{8,20}$/.test(value.trim());

const Contact = ({ darkMode }) => {
  const form = useRef(null);
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);

  const emailConfig = {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  };
  const isEmailConfigured = Object.values(emailConfig).every(Boolean);

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (formData.user_name.trim().length < 2) next.user_name = "Please enter your name.";
    if (!isValidEmail(formData.user_email)) next.user_email = "Please enter a valid email address.";
    if (!isValidPhone(formData.phone)) next.phone = "Please enter a valid phone number.";
    if (formData.message.trim().length < 10) next.message = "Please enter a message (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;
    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    if (!isEmailConfigured) {
      toast.error("Contact form is not configured yet. Please use email or WhatsApp.");
      return;
    }

    setIsSending(true);
    try {
      await emailjs.sendForm(
        emailConfig.serviceId,
        emailConfig.templateId,
        form.current,
        emailConfig.publicKey,
      );
      toast.success("Message sent successfully.");
      setFormData(initialForm);
      form.current?.reset();
    } catch (error) {
      console.error("EmailJS send failed:", error);
      toast.error("Failed to send message. Please try email or WhatsApp.");
    } finally {
      setIsSending(false);
    }
  };

  const inputClass = `w-full rounded-lg border bg-transparent p-3 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
    darkMode ? "border-white/15 placeholder:text-gray-500" : "border-gray-300 placeholder:text-gray-400"
  }`;

  return (
    <section
      id="contact"
      className={`scroll-mt-24 px-6 py-24 transition ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12 text-center"
        >
          <p className={`text-sm font-semibold uppercase tracking-[0.22em] ${darkMode ? "text-orange-300" : "text-orange-600"}`}>Get In Touch</p>
          <h2 className="mt-3 text-4xl font-bold">
            Contact <span className="text-orange-500">Me</span>
          </h2>
          <p className={`mt-3 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
            Let&apos;s build something useful together.
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <Mail className="text-orange-500" aria-hidden="true" />
              <a href={`mailto:${CONTACT.email}`} className="transition hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm">
                {CONTACT.email}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-orange-500" aria-hidden="true" />
              <a href={CONTACT.phoneHref} className="transition hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm">
                {CONTACT.phone}
              </a>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-orange-500" aria-hidden="true" />
              <p>{CONTACT.location}</p>
            </div>

            <div className={`mt-6 rounded-2xl p-6 ${darkMode ? "border border-white/10 bg-white/5" : "border border-gray-200 bg-white"}`}>
              <p className={darkMode ? "text-gray-300" : "text-gray-600"}>
                Open to full-time opportunities as a Full Stack (MERN) Developer,
                with interest in building scalable web products and practical AI-powered features.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe57] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Message on WhatsApp
              </a>
              <p className={`mt-3 text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                Quick response for recruiter or project inquiries.
              </p>
            </div>
          </motion.div>

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            noValidate
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className={`rounded-2xl border p-6 backdrop-blur-md ${darkMode ? "border-white/10 bg-white/5" : "border-gray-200 bg-white/80"}`}
          >
            <div className="mb-5">
              <label htmlFor="user_name" className="mb-2 block text-sm font-medium">Name</label>
              <input id="user_name" type="text" name="user_name" autoComplete="name" placeholder="Your name" value={formData.user_name} onChange={onChange} required aria-invalid={Boolean(errors.user_name)} aria-describedby={errors.user_name ? "user_name-error" : undefined} className={inputClass} />
              {errors.user_name && <p id="user_name-error" className="mt-2 text-sm text-red-400">{errors.user_name}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="user_email" className="mb-2 block text-sm font-medium">Email</label>
              <input id="user_email" type="email" name="user_email" autoComplete="email" placeholder="you@example.com" value={formData.user_email} onChange={onChange} required aria-invalid={Boolean(errors.user_email)} aria-describedby={errors.user_email ? "user_email-error" : undefined} className={inputClass} />
              {errors.user_email && <p id="user_email-error" className="mt-2 text-sm text-red-400">{errors.user_email}</p>}
            </div>

            <div className="mb-5">
              <label htmlFor="phone" className="mb-2 block text-sm font-medium">Phone</label>
              <input id="phone" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="Your phone number" value={formData.phone} onChange={onChange} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} className={inputClass} />
              {errors.phone && <p id="phone-error" className="mt-2 text-sm text-red-400">{errors.phone}</p>}
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
              <textarea id="message" rows="5" name="message" placeholder="Tell me about your project or opportunity..." value={formData.message} onChange={onChange} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={`${inputClass} resize-y`} />
              {errors.message && <p id="message-error" className="mt-2 text-sm text-red-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-3 font-medium text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              {isSending ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {!isEmailConfigured && (
              <p className="mt-3 text-xs text-amber-400">
                Email service is not configured in this environment. Use the email/WhatsApp links instead.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
