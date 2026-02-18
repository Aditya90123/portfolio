import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Navbar = () => {
  useEffect(() => {
    const links = document.querySelectorAll(".header ul a");

    const handleClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();

        const target = (e.currentTarget as HTMLAnchorElement).getAttribute("data-href");
        if (!target) return;

        gsap.to(window, {
          scrollTo: target,
          duration: 1,
          ease: "power2.out",
        });
      }
    };

    links.forEach(link => link.addEventListener("click", handleClick));

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    // ✅ CLEANUP (VERY IMPORTANT)
    return () => {
      links.forEach(link => link.removeEventListener("click", handleClick));
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <img src="/logo.png" alt="Aditya Logo" className="logo-img" />
        </a>

        <a
          href="mailto:aditya_garje@cosmoinstrumentsindia.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          aditya_garje@cosmoinstrumentsindia.com
        </a>

        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
