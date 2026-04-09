"use client"
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_g9xpj7b",     // 👈 replace this
        "template_nyahk64",    // 👈 replace this
        formRef.current!,
        "XwZT86sZCdc7Fpr5q"    // 👈 your public key
      );

      alert("Message sent successfully 🚀");
      formRef.current?.reset();
    } catch (error) {
      console.log(error);
      alert("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={sendEmail}
      className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
    >
      <div className="grid gap-5">
        
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Name
          </label>
          <input
            name="from_name"
            type="text"
            placeholder="Your name"
            required
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Email
          </label>
          <input
            name="from_email"
            type="email"
            placeholder="you@example.com"
            required
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500"
          />
        </div>

        {/* Message */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">
            Project Brief
          </label>
          <textarea
            name="message"
            rows={6}
            placeholder="Tell me about the product..."
            required
            className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/12 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/16 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Start the Conversation"}
        </button>
      </div>
    </form>
  );
}