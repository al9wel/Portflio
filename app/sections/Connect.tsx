"use client";
import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import SectionTitle from "../components/SectionTitle";
import { oswald } from "../fonts";

const Connect = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        "service_jonjuwo",
        "template_l48feea",
        {
          name: formData.name,
          to_name: "Salem Alsawil",
          from_email: formData.email,
          to_email: "sa.al9wel@gmail.com",
          message: formData.message,
        },
        "7qe5nnd3_we68k-2C"
      );
      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="connect" className="p-2 pb-16 overflow-hidden">
      <div className="relative">
        <SectionTitle title={"Connect"} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-8 w-[92%] sm:w-[76%] md:w-[62%] lg:w-[46%] max-w-2xl bg-color9 text-[#141412] rounded-tl-[28px] rounded-br-[28px] rounded-tr-sm rounded-bl-sm border border-black/25 shadow-[0_24px_70px_rgba(0,0,0,0.45)] relative overflow-hidden"
      >
        <div className="noise opacity-25 z-[1]" aria-hidden="true" />

        {/* Editorial Top Bar */}
        <div className="relative z-10 flex items-center justify-between px-5 sm:px-7 py-3 border-b border-black/20">
          <div className="flex items-center gap-2.5">
            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full border-[1.5px] border-black/70" />
              <span className="size-2.5 rounded-full bg-black/75" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-black/60">
              INQUIRY // DIRECT MESSAGE
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/50">
            OPEN FOR WORK
          </span>
        </div>

        {/* Form Body */}
        <div className="relative z-10 px-5 sm:px-8 py-6 sm:py-7">
          <h3
            className={`${oswald.className} text-3xl sm:text-4xl font-bold uppercase tracking-[0.04em] text-[#141412]`}
          >
            Connect With Me
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-black/65">
            Whether you&apos;re looking to build a new website, improve your existing platform, or
            bring a unique project to life, I&apos;m here to help.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/65"
                >
                  01 / Name
                </label>
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  id="name"
                  required
                  type="text"
                  placeholder="Your name"
                  className="w-full px-1 py-2 text-xs sm:text-sm outline-0 border-b border-black/40 focus:border-[#141412] text-[#141412] placeholder:text-black/35 bg-transparent transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/65"
                >
                  02 / Email
                </label>
                <input
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  id="email"
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-1 py-2 text-xs sm:text-sm outline-0 border-b border-black/40 focus:border-[#141412] text-[#141412] placeholder:text-black/35 bg-transparent transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/65"
              >
                03 / Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                id="message"
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full p-2.5 text-xs sm:text-sm outline-0 border border-black/35 focus:border-[#141412] rounded-sm text-[#141412] placeholder:text-black/35 bg-black/[0.04] resize-none transition-colors"
              />
            </div>

            <button
              disabled={loading}
              type="submit"
              className="group mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#141412] py-3 px-4 rounded-sm text-xs uppercase tracking-[0.18em] text-color1 hover:bg-black transition-colors duration-200 cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? "Sending..." : "Send Message"}</span>
              {!loading && (
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </button>

            {status === "sent" && (
              <p className="text-xs text-emerald-950 font-semibold">
                Message sent successfully. I&apos;ll get back to you soon!
              </p>
            )}
            {status === "error" && (
              <p className="text-xs text-red-900 font-semibold">
                Something went wrong. Please try again or reach out via WhatsApp/Email.
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Connect;
