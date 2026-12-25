import { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactUs() {
  const sectionRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("https://formsubmit.co/ajax/mdkousarmia71@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
          _subject: "New portfolio contact message",
          _template: "table",
          _captcha: "false",
          _honey: form._honey.value,
          _blacklist: "mailinator.com,tempmail.com,10minutemail.com,guerrillamail.com",
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-copy, .contact-form",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="bg-base-100 px-5 py-16 text-base-content sm:py-20">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 lg:grid-cols-2 lg:items-center">
        <div className="contact-copy">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#ed2519]">
            Contact Us
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">Let&apos;s work together</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-base-content/70">
            Have a project in mind? Send a message and let&apos;s discuss how I can help bring your idea to life.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <a href="mailto:mdkousarmia71@gmail.com" className="flex items-center gap-3 link link-hover">
              <Mail className="text-[#ed2519]" size={20} />
              mdkousarmia71@gmail.com
            </a>
            <a href="https://wa.me/8801786876781" target="_blank" rel="noreferrer" className="flex items-center gap-3 link link-hover">
              <Phone className="text-[#ed2519]" size={20} />
              01786876781 (WhatsApp)
            </a>
            <p className="flex items-center gap-3">
              <MapPin className="text-[#ed2519]" size={20} />
              Mymensingh, Bangladesh
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="contact-form rounded-xl border border-base-content/10 bg-base-100 p-5 shadow-xl sm:p-6"
        >
          {/* Honeypot: hidden from people, bots fill it and FormSubmit drops the mail */}
          <input name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" type="text" required placeholder="Your name" className="input input-bordered w-full" />
            <input name="email" type="email" required placeholder="Your email" className="input input-bordered w-full" />
          </div>
          <textarea name="message" required placeholder="Tell me about your project" className="textarea textarea-bordered mt-4 min-h-36 w-full" />
          <button type="submit" disabled={status === "sending"} className="btn mt-4 w-full border-none bg-[#ed2519] text-white hover:bg-[#c91d14] disabled:opacity-60 sm:w-auto">
            <Send size={17} />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="mt-3 text-sm font-medium text-green-600">Message sent successfully. I will get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="mt-3 text-sm font-medium text-red-600">Something went wrong. Please email me directly at mdkousarmia71@gmail.com.</p>
          )}
        </form>
      </div>
    </section>
  );
}
