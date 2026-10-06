import {
  FaDownload,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { Typewriter } from "react-simple-typewriter";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import About from "../About/About";
import DotField from "../../../Animation/DotField";
import Service from "../Service/Service";
import Portfolio from "../Portfolio/Portfolio";
import ClientReview from "../ClientReview/ClientReview";
import ContactUs from "../ContactUs/ContactUs";
import LogoSlide from "../LogoSlide/LogoSlide";
import Education from "../Education/Education";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const title = heroRef.current?.querySelector("h1");
      const subTitle = heroRef.current?.querySelector("h3");
      const textBlocks = heroRef.current?.querySelectorAll("p, .social-links, .hero-actions");
      const image = heroRef.current?.querySelector("img");

      gsap.fromTo(
        [title, subTitle].filter(Boolean),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.15 }
      );

      gsap.fromTo(
        textBlocks || [],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, delay: 0.2 }
      );

      gsap.fromTo(
        image,
        { opacity: 0, x: 60, scale: 0.96 },
        { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power3.out", delay: 0.25 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div>
        <div
          ref={heroRef}
          id="hero"
          className="relative flex items-center justify-center overflow-hidden bg-base-100 bg-gradient-to-br from-[#ed2519]/10 via-transparent to-transparent text-base-content md:flex-col"
        >
          <DotField
            dotRadius={1.5}
            dotSpacing={14}
            bulgeStrength={45}
            glowRadius={110}
            sparkle={false}
            waveAmplitude={0}
            cursorRadius={500}
            cursorForce={0.1}
            bulgeOnly
            gradientFrom="rgba(237, 37, 25, 0.35)"
            gradientTo="rgba(252, 165, 165, 0.25)"
            glowColor="rgba(0, 0, 0, 0.45)"
            className="pointer-events-none z-0"
          />
          <div className="relative z-10 w-full max-w-[1200px] flex justify-between items-center gap-10 px-5 max-xl:pt-8 max-lg:flex-col mx-lg:px-0 max-lg:pt-20">
            <div className="w-100% max-w-xl">
              <p className="text-xl font-semibold">Hi, I'm</p>
              <h1 className="text-6xl font-bold mt-2">
                <span className="text-[#ED2519]">Kausar</span> Mia
              </h1>
              <h3 className="text-3xl font-semibold my-6">
                <Typewriter
                  words={[
                    "Web Developer",
                    "React Developer",
                    "Next.js Developer",
                    "JavaScript Developer",
                    "CMS & No-Code Developer",
                  ]}
                  loop={true}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </h3>

              <p className="mb-6 text-lg">
                I build responsive, modern, and user-focused websites and web applications using JavaScript, React, Next.js, and modern frontend technologies.
              </p>
              <p className="mb-6 text-lg">
                I work on real client projects, CMS and no-code platforms, API integrations, and user-friendly interfaces with a strong focus on performance, usability, and business impact.
              </p>
              <div className="social-links flex gap-4 my-4 text-base-content">
                <a
                  href="https://github.com/kausar017"
                  target="_blank"
                  rel="noreferrer"
                  className="z-10"
                >
                  <IoLogoGithub size={30} />
                </a>
                <a
                  href="https://www.facebook.com/kausar017"
                  target="_blank"
                  rel="noreferrer"
                  className="z-10"
                >
                  <FaFacebookF size={30} />
                </a>
                <a
                  href="https://www.instagram.com/md.kousar_mia/"
                  target="_blank"
                  rel="noreferrer"
                  className="z-10"
                >
                  <FaInstagram size={30} />
                </a>
                <a href="https://www.linkedin.com/in/kausar-mia-developer/" target="_blank" rel="noreferrer" className="z-10">
                  <FaLinkedinIn size={30} />
                </a>
              </div>
              <div className="hero-actions flex gap-4 z-10">
                <a
                  href="#portfolio"
                  className="btn bg-[#ED2519] border-none text-white hover:bg-white hover:text-black z-10"
                >
                  View My Work
                </a>
                <a
                  href="/CV/Kausar%20Mia%20Updated%20CV%2006-10-26.pdf"
                  download
                  className="btn text-white bg-transparent border border-white hover:bg-[#ED2519] z-10"
                >
                  Download CV <FaDownload />
                </a>
              </div>
            </div>
            <div>
              <img
                src="https://i.postimg.cc/QNBhzf6d/fg.png"
                // src="https://i.postimg.cc/13bPggS7/control-loop.gif"
                alt="Kausar Mia, frontend and MERN-stack developer"
                className="relative z-10 w-full max-w-3xl mt-10"
              />
            </div>
          </div>
        
        </div>
      </div>

      <section>
        {/* service section */}
        <Service></Service>
        {/* about section  */}
        <About></About>
        {/* education section */}
        <Education></Education>
        {/* logo slide section */}
        <LogoSlide></LogoSlide>
        {/* portfolio section */}
        <Portfolio></Portfolio>
        {/* client review section */}
        <ClientReview></ClientReview>
        {/* contact section */}
        <ContactUs></ContactUs>
      </section>
    </>
  );
}

export default Hero;
