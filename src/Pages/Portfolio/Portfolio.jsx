import React, { useState } from "react";
import "./Portfolio.scss";

// Local portfolio images
import POSImage from "../../assets/pos.jpeg";
import HRMImage from "../../assets/HRM.jpeg";
import MysteryImage from "../../assets/MYSTERY.jpeg";
import ChiragImage from "../../assets/CHIRAG.jpeg";
import HostScopeImage from "../../assets/HOTSCOPE.jpeg";
import IVRImage from "../../assets/IVR.jpeg";
// =========================================
// PROJECT DATA
// =========================================

const projects = [
  // ---------- WEBSITES ----------
  {
    id: 1,
    title: "ALiTech",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/ALiTech.png",
    imageFit: "contain",
  },
  {
    id: 2,
    title: "AutoDeals Pakistan",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/autodeals.png",
    imageFit: "contain",
  },
  {
    id: 3,
    title: "Cyprus Auto Service",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/carfromjapan.jpeg",
    imageFit: "contain",
  },
  {
    id: 4,
    title: "MyAuctionSheet",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/myauctionsheet.png",
    imageFit: "contain",
  },
  {
    id: 5,
    title: "CityBook",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/citybook.jpeg",
    imageFit: "contain",
  },
  {
    id: 6,
    title: "AutoDeals Japan",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/autodealsjapan.png",
    imageFit: "contain",
  },
  {
    id: 7,
    title: "ListNetworks",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/listnetworks.png",
    imageFit: "contain",
  },
  {
    id: 8,
    title: "Punjab Labour Appellate Tribunal",
    category: "websites",
    image:
      "https://wellcreator.com/asessts/images/clients/PLAT_LOGO-removebg-preview.png",
    imageFit: "contain",
    link: "",
  },
  {
    id: 9,
    title: "AutoDeals HRM & CRM",
    category: "websites",
    image:
      "https://wellcreator.com/asessts/images/clients/autodeals-HRM-CRM.jpeg",
    imageFit: "contain",
  },
  {
    id: 10,
    title: "Destination Visa Consultants",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/destination.jpeg",
    imageFit: "contain",
  },
  {
    id: 11,
    title: "Al-Rehman Steel Works",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/arsteel.jpeg",
    imageFit: "contain",
  },
  {
    id: 12,
    title: "Art Bliss Gallery",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/artblissgallery.png",
    imageFit: "contain",
  },
  {
    id: 13,
    title: "Cynosure",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/cynosure.png",
    imageFit: "contain",
  },
  {
    id: 14,
    title: "Connecting",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/connecting.png",
    imageFit: "contain",
  },
  {
    id: 15,
    title: "Beautiful Global",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/clients/BG.png",
    imageFit: "contain",
  },
  {
    id: 16,
    title: "AKI",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/aki_logo.png",
    imageFit: "contain",
  },
  {
    id: 17,
    title: "Pakistan Medical Commission",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/PMC.png",
    imageFit: "contain",
  },
  {
    id: 18,
    title: "Pakistan Cargo Services",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/cargo.png",
    imageFit: "contain",
  },
  {
    id: 19,
    title: "Toyota Walton",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/toyota.png",
    imageFit: "contain",
  },
  {
    id: 20,
    title: "Alife Jewellery",
    category: "websites",
    image: "https://wellcreator.com/asessts/images/Alifejew.png",
    imageFit: "contain",
  },

  // ---------- APPS ----------
  {
    id: 21,
    title: "Fitness Mobile App",
    category: "apps",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000",
    imageFit: "cover",
    className: "mob-apps",
  },
  {
    id: 22,
    title: "Creative Portfolio",
    category: "apps",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1000",
    imageFit: "cover",
    className: "mob-apps",
  },

  // ---------- UNITY GAMES ----------
  {
    id: 23,
    title: "Sniper Shooting Game",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/snipper.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 24,
    title: "Pirates Coin Party",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/coin_pirates.png",
    imageFit: "cover",
    className: "pirates-game",
  },
  {
    id: 25,
    title: "Zombie Survival",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/zombies.jpg",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 26,
    title: "Coin Mania",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/coin_mania.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 27,
    title: "Halloween Adventure",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/halloween.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 28,
    title: "Coin Mania ZRA",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/coin_mania_zra.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 29,
    title: "Gun Games 3D Battle",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/Gun%20Games%203D%20Battle.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 30,
    title: "Zombie Shooting Games Offline",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/Zombie%20Shooting%20Games%20offline.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 31,
    title: "FPS Fire Battleground Survival",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/Fps%20Fire%20Battleground%20Survival.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 32,
    title: "Counter Terrorist Strike 3D",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/Counter%20terrorist%20strike%203D.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 33,
    title: "Commando Missions",
    category: "games",
    image:
      "https://wellcreator.com/asessts/images/unity-development/Commando%20Missions%20Game%20offline.png",
    imageFit: "cover",
    className: "sniper-shooter",
  },
  {
    id: 33,
    title: "AutoDeals Pakistan",
    category: "apps",
    image: "https://wellcreator.com/asessts/images/clients/autodeals.png",
    imageFit: "contain",
  },
  {
    id: 34,
    title: "MyAuctionSheet",
    category: "apps",
    image: "https://wellcreator.com/asessts/images/clients/myauctionsheet.png",
    imageFit: "contain",
  },
  {
    id: 35,
    title: "CityBook",
    category: "apps",
    image: "https://wellcreator.com/asessts/images/clients/citybook.jpeg",
    imageFit: "contain",
  },

  // ---------- PRODUCTS ----------
  // ---------- PRODUCTS ----------
  {
    id: 36,
    title: "POS System",
    category: "products",
    image: POSImage,
    imageFit: "contain",
    className: "wc-product-pos",
  },
  {
    id: 37,
    title: "HRM System",
    category: "products",
    image: HRMImage,
    imageFit: "contain",
    className: "wc-product-hrm",
  },
  {
    id: 38,
    title: "Mystery Shopping",
    category: "products",
    image: MysteryImage,
    imageFit: "contain",
    className: "wc-product-mystery",
  },
  {
    id: 39,
    title: "Chirag",
    category: "products",
    image: ChiragImage,
    imageFit: "contain",
    className: "wc-product-chirag",
  },
  {
    id: 40,
    title: "Booking System",
    category: "products",
    image: "https://itsolution.team/images/products/booking-logo.svg",
    imageFit: "contain",
    className: "wc-product-booking",
  },
  {
    id: 41,
    title: "Host Scope",
    category: "products",
    image: HostScopeImage,
    imageFit: "contain",
    className: "wc-product-host",
  },
  {
    id: 42,
    title: "LMS",
    category: "products",
    image: "https://itsolution.team/images/products/lms-logo.png",
    imageFit: "contain",
    className: "wc-product-lms",
  },
  {
    id: 43,
    title: "Queue",
    category: "products",
    image: "https://itsolution.team/images/products/queue-logo.png",
    imageFit: "contain",
    className: "wc-product-queue",
  },
  {
    id: 44,
    title: "ZT Scope",
    category: "products",
    image: "https://itsolution.team/images/products/ztscope-logo.svg",
    imageFit: "contain",
    className: "wc-product-zscope",
  },
  {
    id: 45,
    title: "IVR System",
    category: "products",
    image: IVRImage,
    imageFit: "contain",
    className: "wc-product-ivr",
  },
  {
    id: 46,
    title: "NetKit",
    category: "products",
    image: "https://itsolution.team/images/products/netkit-logo.svg",
    imageFit: "contain",
    className: "wc-product-netkit",
  },
];

// =========================================
// FILTER OPTIONS
// =========================================

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Websites", value: "websites" },
  { label: "Games", value: "games" },
  { label: "Apps", value: "apps" },
  { label: "Products", value: "products" },
];

// =========================================
// PORTFOLIO COMPONENT
// =========================================

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const getCount = (category) =>
    category === "all"
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  return (
    <div className="wc-portfolio">
      <main className="wc-portfolio">
        {/* HERO SECTION */}
        <section className="wc-hero">
          <div className="wc-container">
            <p className="wc-label">Our Work</p>

            <h1>
              Turning Ideas Into <em>Digital</em> <em>Experiences</em>.
            </h1>

            <p className="wc-lead">
              From high-performing websites and intelligent business platforms
              to immersive mobile apps and engaging games, we create digital
              experiences that bring ideas to life.
            </p>

            <ul className="wc-stats">
              <li>
                <strong>50+</strong>
                <span>Projects Delivered</span>
              </li>

              <li>
                <strong>30+</strong>
                <span>Happy Clients</span>
              </li>

              <li>
                <strong>15+</strong>
                <span>Industries Served</span>
              </li>
            </ul>
          </div>
        </section>

        {/* PORTFOLIO HEADING */}
        <section className="wc-portfolio-heading">
          <div className="wc-container">
            <p className="wc-label">Explore Our Work</p>

            <h2>
              Our Portfolio
            </h2>

            <p>
              A showcase of digital solutions, creative development, and
              technology-driven experiences built to make an impact.
            </p>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section
          className="wc-section wc-section--tint"
          id="projects"
          aria-labelledby="all-title"
        >
          <div className="wc-container">
            <h2 id="all-title" className="wc-title">
              All Projects
            </h2>

            {/* FILTERS */}
            <div
              className="wc-filters"
              role="group"
              aria-label="Filter projects by category"
            >
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className={`wc-filter ${
                    activeFilter === filter.value ? "is-active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                >
                  {filter.label}
                  <b>{getCount(filter.value)}</b>
                </button>
              ))}
            </div>

            <div className="wc-grid">
              {filteredProjects.map((project, index) => (
                <article className="wc-card" key={project.id}>
                  <div className={`wc-card__img ${project.className || ""}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className={
                        project.imageFit === "contain" ? "wc-card__logo" : ""
                      }
                    />
                  </div>

                  <div className="wc-card__info">
                    <h3>{project.title}</h3>
                    <span>↗</span>
                  </div>
                </article>
              ))}
            </div>

            {/* EMPTY STATE */}
            {filteredProjects.length === 0 && (
              <p className="wc-empty">No projects found in this category.</p>
            )}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="wc-cta" id="contact">
          <div className="wc-container">
            <p className="wc-cta-label">Let's Work Together</p>

            <h2>
              Have a Project in <em>Mind?</em>
            </h2>

            <p>
              Let's turn your ideas into powerful digital experiences. Our team
              is ready to help you build something amazing.
            </p>

            <a className="wc-btn" href="https://wellcreator.com/contact-us">
              Start Your Project
              <span aria-hidden="true"> →</span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
