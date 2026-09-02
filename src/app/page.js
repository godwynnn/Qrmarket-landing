"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Storefront2D from "@/components/Storefront2D";

const CurvedConveyor2D = dynamic(() => import("@/components/CurvedConveyor2D"), {
  ssr: false,
});

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const QRCodeSVG = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Anchors */}
    <rect x="5" y="5" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="2.5" />
    <rect x="10" y="10" width="12" height="12" rx="1.5" fill="currentColor" />

    <rect x="73" y="5" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="2.5" />
    <rect x="78" y="10" width="12" height="12" rx="1.5" fill="currentColor" />

    <rect x="5" y="73" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="2.5" />
    <rect x="10" y="78" width="12" height="12" rx="1.5" fill="currentColor" />

    <rect x="78" y="78" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <rect x="81" y="81" width="2" height="2" fill="currentColor" />

    {/* Dots / Matrix Details */}
    <rect x="32" y="5" width="4" height="4" fill="currentColor" />
    <rect x="40" y="5" width="8" height="4" fill="currentColor" />
    <rect x="52" y="5" width="4" height="4" fill="currentColor" />
    <rect x="60" y="5" width="8" height="4" fill="currentColor" />

    <rect x="32" y="13" width="8" height="4" fill="currentColor" />
    <rect x="44" y="13" width="4" height="4" fill="currentColor" />
    <rect x="52" y="13" width="4" height="8" fill="currentColor" />
    <rect x="64" y="13" width="4" height="4" fill="currentColor" />

    <rect x="32" y="21" width="4" height="4" fill="currentColor" />
    <rect x="40" y="21" width="8" height="4" fill="currentColor" />
    <rect x="60" y="21" width="4" height="4" fill="currentColor" />

    <rect x="5" y="32" width="12" height="4" fill="currentColor" />
    <rect x="21" y="32" width="4" height="8" fill="currentColor" />
    <rect x="29" y="32" width="4" height="4" fill="currentColor" />
    <rect x="37" y="32" width="12" height="4" fill="currentColor" />
    <rect x="53" y="32" width="4" height="12" fill="currentColor" />
    <rect x="61" y="32" width="8" height="4" fill="currentColor" />
    <rect x="73" y="32" width="4" height="4" fill="currentColor" />
    <rect x="81" y="32" width="12" height="4" fill="currentColor" />

    <rect x="5" y="40" width="4" height="8" fill="currentColor" />
    <rect x="13" y="40" width="4" height="4" fill="currentColor" />
    <rect x="29" y="40" width="8" height="4" fill="currentColor" />
    <rect x="41" y="40" width="8" height="8" fill="currentColor" />
    <rect x="61" y="40" width="4" height="4" fill="currentColor" />
    <rect x="69" y="40" width="8" height="4" fill="currentColor" />
    <rect x="81" y="40" width="4" height="4" fill="currentColor" />
    <rect x="89" y="40" width="4" height="8" fill="currentColor" />

    <rect x="13" y="48" width="12" height="4" fill="currentColor" />
    <rect x="29" y="48" width="4" height="8" fill="currentColor" />
    <rect x="37" y="48" width="4" height="4" fill="currentColor" />
    <rect x="49" y="48" width="8" height="4" fill="currentColor" />
    <rect x="61" y="48" width="4" height="12" fill="currentColor" />
    <rect x="69" y="48" width="4" height="4" fill="currentColor" />

    <rect x="5" y="60" width="4" height="4" fill="currentColor" />
    <rect x="17" y="60" width="8" height="4" fill="currentColor" />
    <rect x="41" y="60" width="4" height="8" fill="currentColor" />
    <rect x="53" y="60" width="4" height="4" fill="currentColor" />
    <rect x="61" y="60" width="8" height="4" fill="currentColor" />
    <rect x="73" y="60" width="4" height="8" fill="currentColor" />
    <rect x="85" y="60" width="4" height="4" fill="currentColor" />

    <rect x="29" y="68" width="8" height="4" fill="currentColor" />
    <rect x="45" y="68" width="4" height="8" fill="currentColor" />
    <rect x="53" y="68" width="4" height="4" fill="currentColor" />
    <rect x="81" y="68" width="4" height="12" fill="currentColor" />

    <rect x="29" y="76" width="4" height="12" fill="currentColor" />
    <rect x="37" y="76" width="12" height="4" fill="currentColor" />
    <rect x="53" y="76" width="4" height="4" fill="currentColor" />
    <rect x="61" y="76" width="8" height="4" fill="currentColor" />

    <rect x="37" y="84" width="8" height="4" fill="currentColor" />
    <rect x="49" y="84" width="8" height="4" fill="currentColor" />
    <rect x="61" y="84" width="4" height="8" fill="currentColor" />

    <rect x="37" y="92" width="16" height="4" fill="currentColor" />
    <rect x="61" y="92" width="8" height="4" fill="currentColor" />

    {/* Center Brand Badge */}
    <rect x="39" y="39" width="22" height="22" rx="4.5" fill="white" stroke="currentColor" strokeWidth="1.5" />
    <path d="M46 47L50 53L54 47" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isWhiteSection, setIsWhiteSection] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [conveyorProgress, setConveyorProgress] = useState(0);
  const videoRef = useRef(null);

  // Monitor scroll to morph the header styling and detect background color transitions
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      // Detect when scrolled into white-background sections (starting at collage section)
      const collageSection = document.getElementById("collage-section");
      if (collageSection) {
        const rect = collageSection.getBoundingClientRect();
        setIsWhiteSection(rect.top <= 80);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP ScrollTrigger: Description Section Pin & Word-by-Word Text Reveal on Scroll
  useEffect(() => {
    if (typeof window === "undefined") return;

    const descSection = document.getElementById("description-section");
    if (!descSection) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray(".desc-word");
      if (words.length === 0) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: descSection,
          start: "top top",
          end: "+=280%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        }
      });

      // Illuminate each word sequentially on scroll from greyed-out to full #bc6c25 color
      tl.to(words, {
        opacity: 1,
        color: "#bc6c25",
        stagger: 0.04,
        ease: "none"
      })
        .fromTo(".desc-feature-cards",
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.1"
        )
        .fromTo(".desc-cta-btn",
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" },
          "+=0.1"
        );
    }, descSection);

    return () => ctx.revert();
  }, []);

  // GSAP ScrollTrigger pinning and scroll animations
  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = document.getElementById("qr-showcase");
    if (!section) return;

    const ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      // Master Pinned Sequence (Conveyor Ingestion -> QR Scanner -> Storefront -> Products)
      mm.add("(min-width: 768px)", () => {
        // Fade in the conveyor pipe overlay as the user scrolls into the section
        gsap.fromTo(".qr-conveyor-overlay",
          { opacity: 0, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top top",
              scrub: 1,
            }
          }
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=580%",
            pin: true,
            scrub: 1.2,
            anticipatePin: 1,
          }
        });

        const conveyorObj = { progress: 0 };

        // Scene 0: Scrub conveyor packages down the curved track (0 to 1)
        tl.to(conveyorObj, {
          progress: 1,
          duration: 7.0,
          ease: "none",
          onUpdate: () => {
            setConveyorProgress(conveyorObj.progress);
          }
        })
          .to({}, { duration: 3.5 }) // Generous hold at the bottom of the spiral exit
          // Transition Scene 0 -> Scene 1: Fade out Conveyor overlay, fade in QR Scanner gate & captions
          .to(".qr-conveyor-overlay", {
            opacity: 0,
            scale: 0.96,
            duration: 3.0, // Much slower and smoother fade out
            ease: "power2.inOut"
          })
          .fromTo(".qr-left-anim",
            { opacity: 0, x: -60 },
            { opacity: 1, x: 0, duration: 2.5, ease: "power2.out" },
            "<+=1.0"
          )
          .fromTo(".qr-right-anim",
            { opacity: 0, x: 60 },
            { opacity: 1, x: 0, duration: 2.5, ease: "power2.out" },
            "<"
          )
          .fromTo(".qr-telemetry-hud",
            { opacity: 0 },
            { opacity: 1, duration: 2.5, ease: "power2.out" },
            "<"
          )
          .fromTo(".qr-card-container",
            { opacity: 0 },
            { opacity: 1, duration: 0, ease: "power2.out" },
            "<"
          )

          // Hold QR scanner gate
          .to({}, { duration: 0.8 })
          // Scene 2: Fade out QR code and side texts cleanly without zoom explosion
          .to(".qr-card-container", {
            opacity: 0,
            duration: 0,
            ease: "power2.inOut"
          })

          .to(".qr-left-anim", {
            x: -40,
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut"
          }, "<")
          .to(".qr-right-anim", {
            x: 40,
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut"
          }, "<")
          .to(".qr-telemetry-hud", {
            opacity: 0,
            duration: 1.2,
            ease: "power2.inOut"
          }, "<")
          // Scene 3: Pause briefly after QR code section has completely faded out
          .to({}, { duration: 0.3 })
          // Scene 4: ONLY after the QR section fade out is 100% complete, fade in the portal storefront overlay
          .fromTo(".qr-portal-text",
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 2, ease: "power2.out" }
          )
          .to(section, {
            backgroundColor: "#f4f6f0",
            duration: 1.8,
            ease: "power2.out"
          }, "<")
          // Pause briefly to let the user see the closed storefront
          .to({}, { duration: 0.6 })
          // Scene 5: Scroll to slide the glass doors open smoothly
          .to(".qr-door-left", {
            xPercent: -100,
            duration: 3.2,
            ease: "power2.inOut"
          })
          .to(".qr-door-right", {
            xPercent: 100,
            duration: 3.2,
            ease: "power2.inOut"
          }, "<")
          // Generous hold with doors fully open before camera moves through
          .to({}, { duration: 1.0 })
          // Scene 6: Keep scrolling to zoom deep into the storefront, passing through the open doors
          .to(".qr-storefront-card", {
            scale: 6.5,
            duration: 3.2,
            ease: "power2.inOut"
          })
          .to(".qr-ambient-glow", {
            scale: 2.2,
            opacity: 0.95,
            duration: 3,
            ease: "power2.inOut"
          }, "<")
          // Animate the "Products" label inside facade expanding outward
          .to(".qr-store-label", {
            opacity: 0,
            scale: 2.2,
            duration: 1.2,
            ease: "power2.in"
          }, "<")
          // Animate and fix the giant watermark "PRODUCTS" typography to the bottom background
          .fromTo(".qr-watermark-text",
            { opacity: 0, y: 120, scale: 0.8 },
            { opacity: 1, y: 0, scale: 1, duration: 2.8, ease: "power2.out" },
            "<+=0.4"
          )
          // Fade out the storefront as the camera passes through to transition to the next section
          .to(".qr-portal-text", {
            opacity: 0,
            duration: 1.5,
            ease: "power2.in"
          }, "<+=0.6")
          // Scene 7: Fade in the horizontal product gallery overlapping with storefront fade-out
          .fromTo(".qr-product-gallery",
            { opacity: 0 },
            { opacity: 1, duration: 1.2, ease: "power2.out" },
            "<+=0.2"
          )
          // Scene 8: Scrub the horizontal products track from right to left & update progress bar
          .fromTo(".qr-products-track",
            { x: "85vw" },
            { x: "-78vw", duration: 5.5, ease: "power1.inOut" },
            "<"
          )
          .fromTo(".qr-gallery-progress-bar",
            { width: "15%" },
            { width: "100%", duration: 5.5, ease: "power1.inOut" },
            "<"
          )
          // Hold the gallery cards on screen before letting the pin release
          .to({}, { duration: 1.5 });
      });

      // Mobile layout: Full pinned storefront & product sequence without conveyor
      mm.add("(max-width: 767px)", () => {
        const tlMobile = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=450%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          }
        });

        // Scene 1: Reveal QR Scanner gate & captions on entry
        tlMobile.fromTo(".qr-left-anim",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }
        )
        .fromTo(".qr-right-anim",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" },
          "<"
        )
        .fromTo(".qr-card-container",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" },
          "<"
        )

        // Hold QR scanner gate
        .to({}, { duration: 1.0 })

        // Scene 2: Fade out QR code and side texts
        .to(".qr-card-container", {
          opacity: 0,
          duration: 1.5,
          ease: "power2.inOut"
        })
        .to(".qr-left-anim", {
          opacity: 0,
          duration: 1.2,
          ease: "power2.inOut"
        }, "<")
        .to(".qr-right-anim", {
          opacity: 0,
          duration: 1.2,
          ease: "power2.inOut"
        }, "<")

        // Pause briefly
        .to({}, { duration: 0.3 })

        // Scene 3: Fade in the Boutique Storefront
        .fromTo(".qr-portal-text",
          { opacity: 0, scale: 0.92, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 2, ease: "power2.out" }
        )
        .to(section, {
          backgroundColor: "#f4f6f0",
          duration: 1.5,
          ease: "power2.out"
        }, "<")

        // Pause to appreciate closed storefront
        .to({}, { duration: 0.8 })

        // Scene 4: Slide glass doors open smoothly
        .to(".qr-door-left", {
          xPercent: -100,
          duration: 3,
          ease: "power2.inOut"
        })
        .to(".qr-door-right", {
          xPercent: 100,
          duration: 3,
          ease: "power2.inOut"
        }, "<")

        // Hold with doors open
        .to({}, { duration: 1.0 })

        // Scene 5: Zoom through storefront
        .to(".qr-storefront-card", {
          scale: 5.5,
          duration: 3,
          ease: "power2.inOut"
        })
        .to(".qr-ambient-glow", {
          scale: 2,
          opacity: 0.9,
          duration: 2.8,
          ease: "power2.inOut"
        }, "<")
        .to(".qr-store-label", {
          opacity: 0,
          scale: 1.8,
          duration: 1.0,
          ease: "power2.in"
        }, "<")
        .fromTo(".qr-watermark-text",
          { opacity: 0, y: 80, scale: 0.85 },
          { opacity: 1, y: 0, scale: 1, duration: 2.4, ease: "power2.out" },
          "<+=0.3"
        )
        .to(".qr-portal-text", {
          opacity: 0,
          duration: 1.4,
          ease: "power2.in"
        }, "<+=0.6")

        // Scene 6: Fade in Product Gallery
        .fromTo(".qr-product-gallery",
          { opacity: 0 },
          { opacity: 1, duration: 1.2, ease: "power2.out" },
          "<+=0.2"
        )
        // Scrub horizontal products track on mobile
        .fromTo(".qr-products-track",
          { x: "90vw" },
          { x: "-240vw", duration: 6, ease: "power1.inOut" },
          "<"
        )
        .fromTo(".qr-gallery-progress-bar",
          { width: "15%" },
          { width: "100%", duration: 6, ease: "power1.inOut" },
          "<"
        )
        .to({}, { duration: 1.2 });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#fefae0] text-[#2f3e46] selection:bg-[#cad2c5]/60">

      {/* --- HEADER --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? isWhiteSection
            ? "bg-white/90 backdrop-blur-md border-b border-[#2f3e46]/10 py-4 shadow-sm"
            : "bg-[#fefae0]/90 backdrop-blur-md border-b border-[#2f3e46]/10 py-4 shadow-sm"
          : "bg-transparent py-6"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2.5 group">
            <div className="p-1.5 rounded-lg transition-colors duration-300 bg-[#2f3e46] text-white">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <path d="M14 14H16M16 14H18M18 14H21M21 14V17M19 17H16M16 17V21M16 21H21M14 21V19M14 19H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-[#2f3e46] font-display">
              vibe<span className="text-[#84a98c]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Platform", "Solutions", "Developers", "Pricing"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium tracking-wide transition-colors duration-300 text-[#2f3e46]/80 hover:text-[#52796f]"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Action Callouts */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#login"
              className="text-sm font-medium transition-colors duration-300 text-[#2f3e46] hover:text-[#bc6c25]"
            >
              Sign In
            </a>
            <a
              href="#dashboard"
              className="px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 shadow-[0_4px_14px_0_rgba(188,108,37,0.39)] bg-[#bc6c25] text-white hover:bg-[#a0581c] hover:shadow-[0_6px_20px_rgba(188,108,37,0.55)] hover:scale-105 active:scale-95"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Hamburguer Menu */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg transition-colors duration-300 focus:outline-none text-[#2f3e46]"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-x-0 top-[73px] z-40 ${isWhiteSection ? "bg-white" : "bg-[#fefae0]"} border-b border-[#2f3e46]/10 p-6 flex flex-col space-y-4 md:hidden shadow-lg`}
          >
            {["Platform", "Solutions", "Developers", "Pricing"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-[#2f3e46] py-2 border-b border-[#2f3e46]/5 hover:text-[#52796f]"
              >
                {item}
              </a>
            ))}
            <div className="flex flex-col space-y-3 pt-4">
              <a
                href="#login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-2 text-[#2f3e46] font-medium"
              >
                Sign In
              </a>
              <a
                href="#dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center py-3 bg-[#2f3e46] text-white rounded-lg font-semibold"
              >
                Access Engine
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* --- HERO SECTION --- */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#fefae0]">
        {/* Subtle Grid Background Pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none z-0">
          <defs>
            <pattern id="heroGridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2f3e46" strokeWidth="0.5" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGridPattern)" />
        </svg>

        {/* Floating Decorative Modern Sparkles & Starbursts */}
        <div className="absolute top-28 left-[10%] hidden md:block pointer-events-none z-10 opacity-70">
          <motion.svg
            animate={{ rotate: [0, 90, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-8 h-8 text-[#bc6c25]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </motion.svg>
        </div>

        <div className="absolute bottom-32 left-[45%] hidden lg:block pointer-events-none z-10 opacity-50">
          <motion.svg
            animate={{ rotate: [0, -90, 0], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="w-6 h-6 text-[#84a98c]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </motion.svg>
        </div>

        {/* Rotating Circular Seal / Stamp Badge in Top-Right Background */}
        <div className="absolute top-24 right-8 lg:right-20 hidden sm:block pointer-events-none z-10 select-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="w-28 h-28 relative flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#2f3e46]/60">
              <path
                id="textPath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text className="text-[9.5px] font-bold uppercase tracking-[0.24em] fill-current">
                <textPath href="#textPath">
                  • ARTISANAL FLAVOR • FAST DISPATCH • SMART QR
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-[#bc6c25]/10 flex items-center justify-center text-[#bc6c25]">
              <span className="text-xs font-black">100%</span>
            </div>
          </motion.div>
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 sm:px-12 w-full pt-28 pb-16 lg:pt-24 lg:pb-12 min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 xl:gap-8 items-center w-full">

            {/* Left Column (Span 6): Text, Value Proposition & Actions */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">

              {/* Modern Live Status Eyebrow Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 border border-[#2f3e46]/10 backdrop-blur-md shadow-sm mb-6 group hover:border-[#bc6c25]/30 transition-colors"
              >
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#bc6c25] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#bc6c25]"></span>
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#2f3e46] font-display">
                  Smart QR Dining & Kitchen OS
                </span>
                <span className="text-[10px] font-mono font-bold bg-[#84a98c]/20 text-[#2f3e46] px-2 py-0.5 rounded-full">
                  LIVE v4.2
                </span>
              </motion.div>

              {/* Main Headline: Freshly Yours with decorative accents */}
              <div className="relative">
                <motion.h1
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="text-6xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[120px] 2xl:text-[135px] font-bold tracking-tight text-[#bc6c25] text-stroke-white leading-[0.84] font-swanky flex flex-col items-center lg:items-start select-none my-1"
                >
                  <span className="relative inline-block">
                    Freshly
                  </span>
                  <span className="relative inline-flex items-center gap-4">
                    Yours
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="hidden sm:inline-block text-2xl lg:text-4xl text-[#84a98c] drop-shadow-sm font-sans"
                    >
                      ✦
                    </motion.span>
                  </span>
                </motion.h1>
              </div>

              {/* Editorial Sub-Headline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="text-lg sm:text-xl text-[#354f52]/85 font-normal max-w-xl leading-relaxed mt-5 mb-8"
              >
                Artisanal smash burgers crafted with farm-fresh ingredients. Tap the table tag to order directly to your seat in under 60 seconds.
              </motion.p>

              {/* Action Suite: High-Converting CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8 w-full"
              >
                <a
                  href="#description-section"
                  className="px-7 py-3.5 rounded-full bg-[#bc6c25] text-white font-bold text-base shadow-[0_10px_25px_-5px_rgba(188,108,37,0.45)] hover:bg-[#a0581c] hover:shadow-[0_15px_35px_-5px_rgba(188,108,37,0.65)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5 group"
                >
                  <span>Explore Menu</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>

                <a
                  href="#qr-showcase"
                  className="px-6 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#2f3e46] font-semibold text-base border border-[#2f3e46]/12 backdrop-blur-md shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5"
                >
                  <div className="w-6 h-6 rounded-full bg-[#84a98c]/20 flex items-center justify-center text-[#52796f]">
                    <svg className="w-3 h-3 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <span>Instant QR Demo</span>
                </a>
              </motion.div>

              {/* Social Proof & Metrics Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.6 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-5 border-t border-[#2f3e46]/10 text-xs text-[#2f3e46]/75 w-full max-w-lg"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2 overflow-hidden">
                    <div className="w-7 h-7 rounded-full bg-[#cad2c5] border-2 border-white flex items-center justify-center font-bold text-[10px] text-[#2f3e46]">
                      JD
                    </div>
                    <div className="w-7 h-7 rounded-full bg-[#84a98c] border-2 border-white flex items-center justify-center font-bold text-[10px] text-white">
                      MK
                    </div>
                    <div className="w-7 h-7 rounded-full bg-[#bc6c25] border-2 border-white flex items-center justify-center font-bold text-[10px] text-white">
                      ★
                    </div>
                  </div>
                  <div>
                    <div className="flex text-amber-500 text-xs tracking-tight">★★★★★</div>
                    <p className="text-[11px] font-medium"><strong className="text-[#2f3e46]">4.9/5</strong> (2,400+ foodies)</p>
                  </div>
                </div>

                <div className="hidden sm:block h-6 w-px bg-[#2f3e46]/10" />

                <div className="flex items-center gap-2 text-[11px] font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#84a98c]/20 flex items-center justify-center text-[#52796f] text-xs">
                    ⚡
                  </div>
                  <span><strong className="text-[#2f3e46]">8 min</strong> avg table prep</span>
                </div>
              </motion.div>

            </div>

            {/* Right Column (Span 6): Burger Showcase with Floating Interactive Cards */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">

              {/* Ambient Decorative Orbit Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[380px] sm:w-[500px] md:w-[580px] lg:w-[640px] xl:w-[720px] h-[380px] sm:h-[500px] md:h-[580px] lg:h-[640px] xl:h-[720px] rounded-full border border-dashed border-[#84a98c]/35 animate-[spin_60s_linear_infinite]" />
              </div>

              {/* Burger Container with Float animation */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex items-center justify-center"
              >
                {/* Floating Interactive Food Badge 1 (Top Left) */}
                <motion.div
                  animate={{ y: [-6, 8, -6], rotate: [-1, 1.5, -1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-3 -left-4 sm:-left-8 lg:-left-6 xl:-left-10 z-30 bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-[#2f3e46]/10 shadow-[0_15px_30px_-10px_rgba(47,62,70,0.18)] flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#bc6c25]/15 flex items-center justify-center text-xl">
                    🔥
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#2f3e46] font-display">Truffle Smash</span>
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-bold">★ 4.9</span>
                    </div>
                    <span className="text-xs font-black text-[#bc6c25]">$13.90</span>
                  </div>
                </motion.div>

                {/* Floating Interactive Badge 2 (Bottom Right) */}
                <motion.div
                  animate={{ y: [7, -7, 7], rotate: [1, -1, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-4 -right-2 sm:-right-6 lg:-right-4 xl:-right-8 z-30 bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-[#2f3e46]/10 shadow-[0_15px_30px_-10px_rgba(47,62,70,0.18)] flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#84a98c]/20 flex items-center justify-center text-[#52796f]">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                      <rect x="14" y="14" width="7" height="7" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold text-[#84a98c] tracking-wider">Instant Dispatch</p>
                    <p className="text-xs font-bold text-[#2f3e46]">Scan Table 04</p>
                  </div>
                </motion.div>

                {/* Organic Brioche Pill (Bottom Left) */}
                <motion.div
                  animate={{ y: [-4, 5, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-12 -left-6 sm:-left-10 hidden sm:flex items-center gap-1.5 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#2f3e46]/10 shadow-sm text-[11px] font-semibold text-[#2f3e46]"
                >
                  <span>🌿</span>
                  <span>100% Organic Brioche</span>
                </motion.div>

                {/* Burger Main Image - Bigger & Impactful */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="cursor-pointer"
                >
                  <img
                    src="/burger.png"
                    alt="Freshly Prepared Burger"
                    className="w-72 h-72 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] lg:w-[560px] lg:h-[560px] xl:w-[640px] xl:h-[640px] 2xl:w-[720px] 2xl:h-[720px] object-contain drop-shadow-[0_40px_70px_rgba(0,0,0,0.36)] hover:scale-105 transition-transform duration-300"
                  />
                </motion.div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>


      {/* --- Description SECTION --- */}
      <section id="description-section" className="relative w-full text-[#2f3e46] min-h-screen flex items-center justify-center py-20 sm:py-28 lg:py-32 px-6 z-30 bg-[#fefae0] overflow-hidden">

        {/* Subtle Background Geometric Grid Details */}
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="descGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="1" fill="#2f3e46" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#descGrid)" />
          </svg>
        </div>

        {/* Framing Tech Corner Crosshairs */}
        <div className="absolute top-12 left-12 hidden lg:flex items-center space-x-1 text-[#2f3e46]/25 font-mono text-xs select-none pointer-events-none">
          <span>+</span>
          <span className="tracking-widest uppercase text-[10px]">SECTION // 02</span>
        </div>
        <div className="absolute top-12 right-12 hidden lg:flex items-center space-x-1 text-[#2f3e46]/25 font-mono text-xs select-none pointer-events-none">
          <span className="tracking-widest uppercase text-[10px]">CORE ARCHITECTURE</span>
          <span>+</span>
        </div>

        <div className="max-w-5xl mx-auto text-center flex flex-col items-center space-y-8 sm:space-y-10 relative z-10">

          {/* Section Eyebrow Pill */}


          {/* Kinetic Manifesto Text Split by Word for GSAP Scroll Scrub */}
          <div className="flex flex-col items-center">
            <p className="text-2xl sm:text-3xl md:text-2xl lg:text-[46px] font-light leading-[1.3] font-display text-center flex flex-wrap justify-center max-w-4xl tracking-tight select-none">
              {`Your kitchen creates unforgettable flavors. Our platform makes sure more people discover them. Upload your menu in minutes and showcase every dish with confidence. Receive orders in real time without the usual complexity. Manage your menu, track every order, and stay in control from one dashboard.`
                .split(" ")
                .map((word, i) => (
                  <span
                    key={i}
                    className="desc-word inline-block opacity-20 text-[#bc6c25]/30 transition-colors duration-200 mr-[0.26em] mb-[0.14em]"
                  >
                    {word}
                  </span>
                ))}
            </p>
          </div>

          {/* Modern 3-Column Value Pillars */}
          <div className="desc-feature-cards grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full max-w-4xl pt-2">

            {/* Card 1 */}
            <div className="bg-white/80 border border-[#2f3e46]/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 text-left shadow-sm hover:shadow-md hover:border-[#bc6c25]/40 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-[#bc6c25]/10 text-[#bc6c25] flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 group-hover:bg-[#bc6c25] group-hover:text-white transition-all">
                01
              </div>
              <h4 className="font-bold text-base text-[#2f3e46] font-display">Instant Menu Sync</h4>
              <p className="text-xs text-[#354f52]/80 mt-1.5 font-light leading-relaxed">
                Update prices, ingredients, and sold-out specials across every table tag in milliseconds.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/80 border border-[#2f3e46]/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 text-left shadow-sm hover:shadow-md hover:border-[#84a98c]/50 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-[#84a98c]/15 text-[#52796f] flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 group-hover:bg-[#84a98c] group-hover:text-white transition-all">
                02
              </div>
              <h4 className="font-bold text-base text-[#2f3e46] font-display">Direct-to-Kitchen</h4>
              <p className="text-xs text-[#354f52]/80 mt-1.5 font-light leading-relaxed">
                Sub-second order routing with automated station ticket dispatch and prep tracking.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/80 border border-[#2f3e46]/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 text-left shadow-sm hover:shadow-md hover:border-[#2f3e46]/30 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-xl bg-[#2f3e46]/10 text-[#2f3e46] flex items-center justify-center font-bold text-sm mb-3 group-hover:scale-110 group-hover:bg-[#2f3e46] group-hover:text-white transition-all">
                03
              </div>
              <h4 className="font-bold text-base text-[#2f3e46] font-display">Browser-Native</h4>
              <p className="text-xs text-[#354f52]/80 mt-1.5 font-light leading-relaxed">
                No apps to download. Customers pay effortlessly via Apple Pay, Google Pay, or card.
              </p>
            </div>

          </div>

          {/* Action Button & Assurance Badges */}
          <div className="desc-cta-btn flex flex-col items-center space-y-4 pt-2">
            <a
              href="#upload-menu"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-[#bc6c25] hover:bg-[#a0581c] text-white font-bold text-lg rounded-full shadow-[0_10px_25px_-5px_rgba(188,108,37,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(188,108,37,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 group"
            >
              <span>Get Started Now</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            {/* Assurance trust micro-badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#2f3e46]/60 font-medium">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-[#84a98c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                Instant 3-minute setup
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-[#84a98c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                No special hardware required
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-[#84a98c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                14-day free trial
              </span>
            </div>
          </div>

        </div>

        {/* Large Decorative Jelly/Wave Bottom Shape */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden pointer-events-none z-20" style={{ lineHeight: 0 }}>
          <svg
            className="relative block w-full"
            style={{ height: 'clamp(80px, 12vw, 200px)' }}
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Main jelly blob shape */}
            <path
              d="M0,160 C120,220 240,280 360,260 C480,240 540,140 720,120 C900,100 960,200 1080,220 C1200,240 1320,180 1440,160 L1440,320 L0,320 Z"
              fill="white"
            />
            {/* Secondary subtle inner curve for organic depth */}
            <path
              d="M0,200 C160,260 320,280 480,250 C640,220 720,170 900,160 C1080,150 1200,210 1440,200 L1440,320 L0,320 Z"
              fill="white"
              opacity="0.6"
            />
            {/* Topmost soft highlight edge */}
            <path
              d="M0,240 C200,270 400,290 600,270 C800,250 1000,230 1200,250 C1320,260 1400,260 1440,250 L1440,320 L0,320 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* --- Playful 5-Image Collage (scrolls naturally, NOT pinned) --- */}
      <section id="collage-section" className="relative w-full z-20 bg-white overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="w-full max-w-6xl mx-auto px-6 mb-10 sm:mb-14 lg:mb-16 flex items-center justify-center">
          <div className="relative inline-flex items-center justify-center">

            {/* Chef Image 2 on Left Side with Dedicated Spacing */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="absolute right-full mr-1 sm:mr-2 md:mr-3 lg:mr-0 top-1/2 -translate-y-1/2 pointer-events-none z-10"
            >
              <img
                src="/asset/chef/2.png"
                alt="Chef"
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 object-contain drop-shadow-2xl max-w-none"
              />
            </motion.div>

            {/* Section Caption — fade in */}
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#bc6c25] font-swanky select-none"
            >
              Scan. Order. Savour.
            </motion.h2>

          </div>
        </div>

        {/* Images Container */}
        <div className="relative w-full max-w-6xl mx-auto px-6" style={{ minHeight: 'clamp(440px, 60vw, 750px)' }}>

          {/* --- 5 Images: Stacked on top of each other in center, then splash out --- */}

          {/* Image 1 — Splashes to Top Left */}
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: "-50%", rotate: -2, scale: 0.95 }}
            whileInView={{
              opacity: [0, 1, 1, 1],
              x: ["-50%", "-50%", "-50%", "-145%"],
              y: ["-50%", "-50%", "-50%", "-130%"],
              rotate: [-2, -2, -2, -6],
              scale: [0.95, 0.98, 0.98, 1],
            }}
            transition={{
              duration: 0.5,
              times: [0, 0.28, 0.52, 1],
              ease: [0.16, 1, 0.3, 1],
              delay: 0.05,
            }}
            viewport={{ once: true, amount: 0.25 }}
            className="absolute top-[50%] left-[50%] w-[34%] sm:w-[28%] md:w-[25%] lg:w-[22%] rounded-2xl overflow-hidden shadow-[0_20px_60px_-12px_rgba(0,0,0,0.25)] ring-[5px] ring-white z-[1]"
          >
            <img
              src="/asset/1.jpg"
              alt="Restaurant ambiance"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </motion.div>

          {/* Image 2 — Splashes to Top Center (on top of deck) */}
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: "-50%", rotate: 1, scale: 0.95 }}
            whileInView={{
              opacity: [0, 1, 1, 1],
              x: ["-50%", "-50%", "-50%", "-50%"],
              y: ["-50%", "-50%", "-50%", "-140%"],
              rotate: [1, 1, 1, 3],
              scale: [0.95, 0.98, 0.98, 1],
            }}
            transition={{
              duration: 0.7,
              times: [0, 0.28, 0.52, 1],
              ease: [0.16, 1, 0.3, 1],
              delay: 0.1,
            }}
            viewport={{ once: true, amount: 0.25 }}
            className="absolute top-[50%] left-[50%] w-[34%] sm:w-[28%] md:w-[25%] lg:w-[22%] rounded-2xl overflow-hidden shadow-[0_24px_70px_-14px_rgba(0,0,0,0.3)] ring-[5px] ring-white z-[5]"
          >
            <img
              src="/asset/2.jpg"
              alt="Delicious cuisine"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </motion.div>

          {/* Image 3 — Splashes to Top Right */}
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: "-50%", rotate: -1, scale: 0.95 }}
            whileInView={{
              opacity: [0, 1, 1, 1],
              x: ["-50%", "-50%", "-50%", "45%"],
              y: ["-50%", "-50%", "-50%", "-130%"],
              rotate: [-1, -1, -1, 6],
              scale: [0.95, 0.98, 0.98, 1],
            }}
            transition={{
              duration: 0.9,
              times: [0, 0.28, 0.52, 1],
              ease: [0.16, 1, 0.3, 1],
              delay: 0.15,
            }}
            viewport={{ once: true, amount: 0.25 }}
            className="absolute top-[50%] left-[50%] w-[34%] sm:w-[28%] md:w-[25%] lg:w-[22%] rounded-2xl overflow-hidden shadow-[0_18px_50px_-10px_rgba(0,0,0,0.22)] ring-[5px] ring-white z-[2]"
          >
            <img
              src="/asset/3.jpg"
              alt="Fresh ingredients"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </motion.div>

          {/* Image 4 — Splashes to Bottom Left */}
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: "-50%", rotate: 2, scale: 0.95 }}
            whileInView={{
              opacity: [0, 1, 1, 1],
              x: ["-50%", "-50%", "-50%", "-100%"],
              y: ["-50%", "-50%", "-50%", "0%"],
              rotate: [2, 2, 2, 4],
              scale: [0.95, 0.98, 0.98, 1],
            }}
            transition={{
              duration: 1.1,
              times: [0, 0.28, 0.52, 1],
              ease: [0.16, 1, 0.3, 1],
              delay: 0.2,
            }}
            viewport={{ once: true, amount: 0.25 }}
            className="absolute top-[50%] left-[50%] w-[34%] sm:w-[28%] md:w-[25%] lg:w-[22%] rounded-2xl overflow-hidden shadow-[0_22px_55px_-10px_rgba(0,0,0,0.24)] ring-[5px] ring-white z-[3]"
          >
            <img
              src="/asset/4.jpg"
              alt="Plated dish"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </motion.div>

          {/* Image 5 — Splashes to Bottom Right */}
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: "-50%", rotate: 0, scale: 0.95 }}
            whileInView={{
              opacity: [0, 1, 1, 1],
              x: ["-50%", "-50%", "-50%", "0%"],
              y: ["-50%", "-50%", "-50%", "0%"],
              rotate: [0, 0, 0, -5],
              scale: [0.95, 0.98, 0.98, 1],
            }}
            transition={{
              duration: 1.3,
              times: [0, 0.28, 0.52, 1],
              ease: [0.16, 1, 0.3, 1],
              delay: 0.25,
            }}
            viewport={{ once: true, amount: 0.25 }}
            className="absolute top-[50%] left-[50%] w-[34%] sm:w-[28%] md:w-[25%] lg:w-[22%] rounded-2xl overflow-hidden shadow-[0_20px_60px_-12px_rgba(0,0,0,0.28)] ring-[5px] ring-white z-[4]"
          >
            <img
              src="/asset/5.jpg"
              alt="Kitchen preparation"
              className="w-full h-auto object-cover aspect-[4/5]"
            />
          </motion.div>

        </div>
      </section>

      {/* --- MASTER PINNED SHOWCASE SECTION --- */}
      <section id="qr-showcase" className="relative w-full z-20 bg-white overflow-hidden">

        {/* 2D Curved Conveyor Ingestion Overlay (Scene 0) */}
        <div className="qr-conveyor-overlay absolute inset-0 hidden md:flex items-center justify-center pointer-events-auto opacity-100 z-30 w-full h-full overflow-hidden">
          <CurvedConveyor2D progress={conveyorProgress} />
        </div>
        {/* High-Tech Telemetry HUD Overlays */}
        <div className="qr-telemetry-hud absolute top-8 left-8 hidden lg:flex items-center space-x-2.5 text-[10px] font-mono uppercase tracking-widest text-[#bc6c25] bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bc6c25]/15 shadow-sm z-30 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-[#bc6c25] animate-pulse" />
          <span>SYS_STATUS: OPERATIONAL</span>
          <span className="text-[#bc6c25]/40">|</span>
          <span>FREQ: 915 MHz</span>
        </div>

        <div className="qr-telemetry-hud absolute top-8 right-8 hidden lg:flex items-center space-x-2.5 text-[10px] font-mono uppercase tracking-widest text-[#bc6c25] bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bc6c25]/15 shadow-sm z-30 pointer-events-none">
          <span>LATENCY: 45ms</span>
          <span className="text-[#bc6c25]/40">|</span>
          <span>37.7749° N, 122.4194° W</span>
        </div>

        <div className="qr-telemetry-hud absolute bottom-8 left-8 hidden lg:flex items-center space-x-2.5 text-[10px] font-mono uppercase tracking-widest text-[#bc6c25] bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bc6c25]/15 shadow-sm z-30 pointer-events-none">
          <span>ENCODING: AES-256-GCM</span>
        </div>

        <div className="qr-telemetry-hud absolute bottom-8 right-8 hidden lg:flex items-center space-x-2.5 text-[10px] font-mono uppercase tracking-widest text-[#bc6c25] bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#bc6c25]/15 shadow-sm z-30 pointer-events-none">
          <span>VIBE-ENGINE v4.2</span>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-0 min-h-screen lg:h-screen flex items-center justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center w-full relative">

            {/* Left Column: Large Text Caption */}
            <div className="qr-left-anim text-left lg:text-right flex flex-col lg:items-end space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#84a98c] font-display">
                01 / Scannable Telemetry
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-[#2f3e46] leading-tight font-display">
                One Tag. <br className="hidden lg:inline" />
                Instant <br className="hidden lg:inline" />
                Routing.
              </h2>
              <div className="w-12 h-1 bg-[#84a98c] lg:ml-auto rounded-full" />
            </div>

            {/* Center Column: Centralized QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="qr-card-container relative group p-8 bg-white rounded-3xl border border-[#2f3e46]/8 shadow-xl hover:shadow-2xl transition-all duration-500 max-w-[320px] w-full aspect-square flex items-center justify-center">
                {/* Pulsing glow background */}
                <div className="absolute inset-0 bg-[#84a98c]/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10" />

                {/* Holographic scanner corners */}
                <div className="absolute top-6 left-6 w-6 h-6 border-t-2 border-l-2 border-[#2f3e46]/60 rounded-tl" />
                <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-[#2f3e46]/60 rounded-tr" />
                <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-[#2f3e46]/60 rounded-bl" />
                <div className="absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-[#2f3e46]/60 rounded-br" />

                {/* QR Vector Pattern */}
                <QRCodeSVG className="qr-vector-pattern w-48 h-48 text-[#2f3e46] transition-transform duration-500 group-hover:scale-[1.02]" />

                {/* Laser Scan Line (Framer Motion Animated) */}
                <motion.div
                  animate={{ y: [0, 180, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut"
                  }}
                  className="absolute left-6 right-6 top-8 h-[2.5px] bg-[#84a98c] opacity-70 shadow-[0_0_10px_rgba(132,169,140,0.8)] pointer-events-none"
                />
              </div>
              {/* Small status indicator */}
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#2f3e46]/60 mt-4 font-display">
                Scan state: encrypted payload
              </span>
            </div>

            {/* Right Column: Caption and Description */}
            <div className="qr-right-anim text-left flex flex-col space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#84a98c] font-display">
                02 / Low Latency Diverters
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2f3e46] font-display">
                45ms Decision Pipeline
              </h3>
              <p className="text-base text-[#354f52]/80 leading-relaxed font-light">
                Vibe printed QR tags embed cryptographic routing metadata. Checked at high-speed terminals, diverters actuate automatically—shifting cargo without manual pipeline intervention.
              </p>
            </div>

          </div>
        </div>

        {/* 2D Storefront overlay that fades in after QR code zoom */}
        <div className="qr-portal-text absolute inset-0 flex items-center justify-center pointer-events-auto opacity-0 z-10 w-full h-full overflow-hidden px-4 sm:px-6">
          {/* Ambient Depth Glow */}
          <div className="qr-ambient-glow absolute w-[300px] sm:w-[450px] md:w-[550px] h-[300px] sm:h-[450px] md:h-[550px] bg-gradient-to-r from-[#84a98c]/35 via-[#cad2c5]/25 to-transparent blur-3xl rounded-full pointer-events-none opacity-40 -z-10" />
          <Storefront2D />
        </div>

        {/* Horizontal Product Gallery overlay that fades in during storefront zoom-through */}
        <div className="qr-product-gallery absolute inset-0 flex flex-col justify-center py-10 pointer-events-none opacity-0 z-20 w-full h-full overflow-hidden">
          <div className="max-w-7xl mx-auto w-full mb-6 md:mb-8 px-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#84a98c] font-display">
                03 / Vibe Ecosystem Products
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#2f3e46] font-display mt-1.5">
                Hardware & Cryptographic Tags
              </h2>
            </div>

            {/* Live Progress Bar & Index Indicator */}
            <div className="flex items-center space-x-4 bg-white/70 backdrop-blur-md px-4 py-2 rounded-xl border border-[#2f3e46]/10 shadow-sm pointer-events-auto">
              <span className="text-xs font-bold font-mono text-[#2f3e46]">01</span>
              <div className="w-32 h-1.5 bg-[#2f3e46]/10 rounded-full overflow-hidden relative">
                <div className="qr-gallery-progress-bar absolute left-0 top-0 bottom-0 w-[15%] bg-[#84a98c] rounded-full transition-all duration-75" />
              </div>
              <span className="text-xs font-bold font-mono text-[#2f3e46]/50">06</span>
            </div>
          </div>

          {/* Horizontal scroll track */}
          <div className="w-full relative overflow-hidden py-4 flex items-center">
            <div className="qr-products-track flex space-x-6 px-12 w-max pointer-events-auto">

              {/* Card 1: Vibe Tag Core */}
              <div className="bg-white/85 border border-[#2f3e46]/10 backdrop-blur-md shadow-lg rounded-2xl p-6 w-[280px] shrink-0 flex flex-col justify-between hover:border-[#84a98c]/50 hover:shadow-2xl hover:shadow-[#84a98c]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/card">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-4 group-hover/card:bg-[#84a98c] group-hover/card:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c]">Cryptographic Tags</span>
                  <h3 className="text-lg font-bold text-[#2f3e46] font-display mt-1">Vibe Tag Core</h3>
                  <p className="text-xs text-[#354f52]/80 mt-2 font-light leading-relaxed">
                    Low-profile adhesive micro-dot labels containing encrypted routing payload blocks.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2f3e46]/5">
                  <span className="text-sm font-bold text-[#2f3e46] font-display">$1.49 / unit</span>
                  <span className="text-[9px] uppercase font-mono bg-[#84a98c]/15 text-[#52796f] px-2 py-0.5 rounded">Scannable</span>
                </div>
              </div>

              {/* Card 2: Scanner Gate Pro */}
              <div className="bg-white/85 border border-[#2f3e46]/10 backdrop-blur-md shadow-lg rounded-2xl p-6 w-[280px] shrink-0 flex flex-col justify-between hover:border-[#84a98c]/50 hover:shadow-2xl hover:shadow-[#84a98c]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/card">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-4 group-hover/card:bg-[#84a98c] group-hover/card:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c]">Gateway Hardware</span>
                  <h3 className="text-lg font-bold text-[#2f3e46] font-display mt-1">Scanner Gate Pro</h3>
                  <p className="text-xs text-[#354f52]/80 mt-2 font-light leading-relaxed">
                    Industrial gantry scanner capable of reading moving micro-tags at speeds up to 12m/s.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2f3e46]/5">
                  <span className="text-sm font-bold text-[#2f3e46] font-display">$899.00</span>
                  <span className="text-[9px] uppercase font-mono bg-[#84a98c]/15 text-[#52796f] px-2 py-0.5 rounded">High speed</span>
                </div>
              </div>

              {/* Card 3: Diverter Unit X1 */}
              <div className="bg-white/85 border border-[#2f3e46]/10 backdrop-blur-md shadow-lg rounded-2xl p-6 w-[280px] shrink-0 flex flex-col justify-between hover:border-[#84a98c]/50 hover:shadow-2xl hover:shadow-[#84a98c]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/card">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-4 group-hover/card:bg-[#84a98c] group-hover/card:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c]">Actuators</span>
                  <h3 className="text-lg font-bold text-[#2f3e46] font-display mt-1">Diverter Unit X1</h3>
                  <p className="text-xs text-[#354f52]/80 mt-2 font-light leading-relaxed">
                    Pneumatic mechanical flipper arm with 35ms reaction speed for rapid sorting.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2f3e46]/5">
                  <span className="text-sm font-bold text-[#2f3e46] font-display">$420.00</span>
                  <span className="text-[9px] uppercase font-mono bg-[#84a98c]/15 text-[#52796f] px-2 py-0.5 rounded">Pneumatic</span>
                </div>
              </div>

              {/* Card 4: Edge Gateway Mini */}
              <div className="bg-white/85 border border-[#2f3e46]/10 backdrop-blur-md shadow-lg rounded-2xl p-6 w-[280px] shrink-0 flex flex-col justify-between hover:border-[#84a98c]/50 hover:shadow-2xl hover:shadow-[#84a98c]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/card">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-4 group-hover/card:bg-[#84a98c] group-hover/card:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c]">Computing</span>
                  <h3 className="text-lg font-bold text-[#2f3e46] font-display mt-1">Edge Gateway Mini</h3>
                  <p className="text-xs text-[#354f52]/80 mt-2 font-light leading-relaxed">
                    Compact on-premise edge computing node for instant cryptographic verification.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2f3e46]/5">
                  <span className="text-sm font-bold text-[#2f3e46] font-display">$650.00</span>
                  <span className="text-[9px] uppercase font-mono bg-[#84a98c]/15 text-[#52796f] px-2 py-0.5 rounded">ARM64</span>
                </div>
              </div>

              {/* Card 5: Telemetry Node */}
              <div className="bg-white/85 border border-[#2f3e46]/10 backdrop-blur-md shadow-lg rounded-2xl p-6 w-[280px] shrink-0 flex flex-col justify-between hover:border-[#84a98c]/50 hover:shadow-2xl hover:shadow-[#84a98c]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/card">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-4 group-hover/card:bg-[#84a98c] group-hover/card:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c]">Active Beacons</span>
                  <h3 className="text-lg font-bold text-[#2f3e46] font-display mt-1">Telemetry Node</h3>
                  <p className="text-xs text-[#354f52]/80 mt-2 font-light leading-relaxed">
                    Active Bluetooth IoT tracker beacon for tracking valuable cargo routing in real-time.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2f3e46]/5">
                  <span className="text-sm font-bold text-[#2f3e46] font-display">$59.00</span>
                  <span className="text-[9px] uppercase font-mono bg-[#84a98c]/15 text-[#52796f] px-2 py-0.5 rounded">100m Range</span>
                </div>
              </div>

              {/* Card 6: Diverter Controller */}
              <div className="bg-white/85 border border-[#2f3e46]/10 backdrop-blur-md shadow-lg rounded-2xl p-6 w-[280px] shrink-0 flex flex-col justify-between hover:border-[#84a98c]/50 hover:shadow-2xl hover:shadow-[#84a98c]/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer group/card">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-4 group-hover/card:bg-[#84a98c] group-hover/card:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#84a98c]">Pneumatics</span>
                  <h3 className="text-lg font-bold text-[#2f3e46] font-display mt-1">Diverter Engine</h3>
                  <p className="text-xs text-[#354f52]/80 mt-2 font-light leading-relaxed">
                    Controller board orchestrating physical conveyor arms and cargo sorters on the floor.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-[#2f3e46]/5">
                  <span className="text-sm font-bold text-[#2f3e46] font-display">$1,200.00</span>
                  <span className="text-[9px] uppercase font-mono bg-[#84a98c]/15 text-[#52796f] px-2 py-0.5 rounded">High speed</span>
                </div>
              </div>

            </div>
          </div>

          {/* Giant Bottom Fixed Watermark Typography: "PRODUCTS" */}
          <div className="qr-watermark-container absolute bottom-0 left-0 right-0 w-full overflow-hidden pointer-events-none select-none z-0 flex items-end justify-center">
            <span className="qr-watermark-text text-[19vw] sm:text-[16vw] md:text-[14vw] font-black uppercase tracking-[0.14em] font-display text-[#2f3e46]/[0.05] leading-none whitespace-nowrap translate-y-3 sm:translate-y-5 md:translate-y-8 will-change-transform opacity-0">
              PRODUCTS
            </span>
          </div>
        </div>
      </section>

      {/* --- VALUE PROPOSITION SECTION --- */}
      <section id="value-prop-section" className="bg-[#f8f9fa] py-24 px-6 border-t border-[#2f3e46]/5 relative z-30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h.01M16 20h2M4 8h12M4 12h4m0 0l-1.5-1.5M8 12l-1.5 1.5M4 16h8" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#2f3e46] mb-3">High-Density QR Telemetry</h3>
                <p className="text-sm text-[#354f52]/80 leading-relaxed font-light">
                  Optimized micro-dot QR tags readable at up to 6 meters, even in dim warehouse environments or rapid motion.
                </p>
              </div>
              <a href="#" className="text-sm font-bold text-[#52796f] hover:text-[#2f3e46] mt-6 inline-flex items-center">
                <span>Read specs</span> <span className="ml-1">→</span>
              </a>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#2f3e46] mb-3">Sub-Second Routing Decisions</h3>
                <p className="text-sm text-[#354f52]/80 leading-relaxed font-light">
                  Our low-latency engine responds in less than 45ms, coordinating multi-lane diverters dynamically.
                </p>
              </div>
              <a href="#" className="text-sm font-bold text-[#52796f] hover:text-[#2f3e46] mt-6 inline-flex items-center">
                <span>View latency graphs</span> <span className="ml-1">→</span>
              </a>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#cad2c5]/35 flex items-center justify-center text-[#2f3e46] mb-6">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#2f3e46] mb-3">Military-Grade Authenticity</h3>
                <p className="text-sm text-[#354f52]/80 leading-relaxed font-light">
                  Cryptographically secure QR codes prevent tag spoofing, cloning, and routing hijacks at check-in terminals.
                </p>
              </div>
              <a href="#" className="text-sm font-bold text-[#52796f] hover:text-[#2f3e46] mt-6 inline-flex items-center">
                <span>Security details</span> <span className="ml-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* --- FOOTER --- */}
      <footer className="bg-[#2f3e46] text-[#cad2c5] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center space-x-2.5 mb-6">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <path d="M14 14H16M16 14H18M18 14H21M21 14V17M21 17H19M19 17H16M16 17V21M16 21H21M14 21V19M14 19H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-lg font-bold text-white tracking-wider font-display">vibe.</span>
            </div>
            <p className="text-xs text-[#cad2c5]/60 leading-relaxed">
              Industrial QR-routing solutions for global supply chains. Designing the next standard of cargo teleportation tracking.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest font-display">Core Tech</h4>
            <ul className="space-y-2.5 text-xs text-[#cad2c5]/75">
              <li><a href="#" className="hover:text-white transition-colors duration-200">Mill Diverters</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">QR Telemetry APIs</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Terminal Hardware Specs</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Pipeline Simulator</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest font-display">Resources</h4>
            <ul className="space-y-2.5 text-xs text-[#cad2c5]/75">
              <li><a href="#" className="hover:text-white transition-colors duration-200">API Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Whitepapers</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Security Architecture</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Support Center</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest font-display">Enterprise</h4>
            <ul className="space-y-2.5 text-xs text-[#cad2c5]/75">
              <li><a href="#" className="hover:text-white transition-colors duration-200">Consulting Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Industrial Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Global Partners</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-200">Contact Sales</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-[#cad2c5]/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-[#cad2c5]/50">
          <p>© {new Date().getFullYear()} Vibe Logistics. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Global SLA</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
