import { useEffect, useRef } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current
      ? [...sectionRef.current.querySelectorAll(".about-heading, .about-copy, .about-image, .about-button")]
      : [];

    if (!elements.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        elements,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform, opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} id="about" className="overflow-hidden bg-base-100 px-5 pb-0 pt-8 text-base-content sm:pt-10">
      <div>
        <h2 className="about-heading text-center text-3xl font-bold">About Me</h2>
        <p className="about-copy text-center mt-4 max-w-xl mx-auto px-5 text-md">
          I’m a Web Developer focused on building responsive, modern, and user-friendly websites and web applications using JavaScript, React, Next.js, and modern web technologies.
        </p>
      </div>
      <div className="mx-auto mt-5 flex w-full max-w-[1200px] flex-col items-center justify-between gap-6 lg:flex-row lg:items-end lg:gap-12">
        <div className="about-image flex w-full max-w-xl items-center justify-center self-center lg:self-end">
          <img
            className="mx-auto block w-full max-w-xl"
            src="https://i.postimg.cc/QNBhzf6d/fg.png"
            alt="kauser-img"
          />
        </div>
        <div className="about-copy w-full max-w-[600px] self-center text-base leading-relaxed lg:text-sm">
          <p className="mb-4">
            I’m Kausar Mia, a Web Developer with hands-on experience building responsive websites and web applications using JavaScript, React, Next.js and modern frontend technologies.
          </p>
          <p className="mb-4">
            I have worked on real-world client projects across custom web development, CMS, no-code platforms, API integration, responsive UI development, and maintenance work. I enjoy turning ideas into clean, functional, and scalable digital experiences.
          </p>
          <p className="mb-4">
            Currently, I’m expanding my skills in full-stack development and AI-assisted software development, with a focus on creating scalable and user-focused applications that solve real business problems.
          </p>
          <p>
            I value clean code, continuous learning, and practical problem-solving, and I’m always looking for opportunities to build better digital products with strong user experience and business impact.
          </p>
          <a
            href="#contact"
            className="about-button btn mt-6 border-none bg-[#ed2519] px-6 py-5 text-white hover:bg-white hover:text-black"
          >
            <FaPhoneAlt /> Contact Me
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
