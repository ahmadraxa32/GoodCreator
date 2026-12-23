import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Store,
  ChevronDown,
  ArrowUpRight,
  Network,
  Code2,
  RefreshCcw,
  Layers3,
  Users,
  BriefcaseBusiness, // HRM icon
  Search,
  Rocket,
  CalendarDays,
  Globe,
  X,
  PanelsTopLeft,
  Menu,
  ShoppingBag,
  ShoppingCart,
  Wrench,
  MonitorCog,
} from "lucide-react";
import "./header.scss";

const services = [
  {
    title: "Development",
    description: "Build powerful digital products",
    links: [
      { name: "Hire a Developer", path: "/hire-a-devloper", icon: Users },
      { name: ".NET Development", path: "/dotNetDev", icon: Code2 },
      {
        name: "Full Cycle Development",
        path: "/full-cycle-development",
        icon: Rocket,
      },
      {
        name: "Shopify Development",
        path: "/shopify-development",
        icon: ShoppingBag,
      },
      { name: "UI/UX Design", path: "/uiux-devlopment", icon: PanelsTopLeft },
      { name: "Mystery Shopping", path: "/mystery-shopping", icon: Store },
      { name: "POS Development", path: "/pos", icon: ShoppingCart },
    ],
  },
  {
    title: "Modernization",
    description: "Modernize your existing technology",
    links: [
      {
        name: "App Modernization",
        path: "/app-modernization",
        icon: RefreshCcw,
      },
      { name: "Discovery Phase", path: "/discovery-phase", icon: Search },
      { name: "Web Maintenance", path: "/web-maintenance", icon: Wrench },
      {
        name: "Website Redesign",
        path: "/website-redesign",
        icon: PanelsTopLeft,
      },
      {
        name: "Network Solutions",
        path: "/network",
        icon: Network,
      },
    ],
  },
  {
    title: "Digital Solutions",
    description: "Solutions that accelerate business growth",
    links: [
      { name: "SaaS Development", path: "/saas-page", icon: Layers3 },
      { name: "Booking Solutions", path: "/bookings", icon: CalendarDays },
      { name: "Referral Program", path: "/refferal", icon: Globe },
      { name: "IT Consulting", path: "/it-consulting", icon: MonitorCog },
      { name: "MVP Development", path: "/mvp-development", icon: Rocket },
      {
        name: "HRM Software",
        path: "/hrm",
        icon: BriefcaseBusiness,
      },
    ],
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const toggleServices = () => {
    setServicesOpen((prev) => !prev);
  };

  return (
    <header className="wc-header">
      <div className="wc-header__container">
        {/* BRAND */}
        <Link to="/" className="wc-header__brand" onClick={closeMenu}>
          <span className="wc-header__logo">W</span>

          <span className="wc-header__brand-text">
            <span className="wc-header__brand-name">
              Well<span>creator</span>
            </span>
            <small>Digital Excellence</small>
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className={`wc-header__nav ${menuOpen ? "is-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          {/* SERVICES */}
          <div
            className={`wc-header__services ${servicesOpen ? "is-open" : ""}`}
            onMouseEnter={() => {
              if (window.matchMedia("(min-width: 1051px)").matches) {
                setServicesOpen(true);
              }
            }}
            onMouseLeave={() => {
              if (window.matchMedia("(min-width: 1051px)").matches) {
                setServicesOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="wc-header__services-btn"
              onClick={toggleServices}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown size={16} />
            </button>

            {/* MEGA MENU */}
            <div className="wc-header__mega-menu">
              <div className="wc-header__mega-inner">
                {/* INTRO */}
                <div className="wc-header__mega-intro">
                  <span className="wc-header__eyebrow">
                    <span className="wc-header__eyebrow-line" />
                    OUR EXPERTISE
                  </span>

                  <h3>
                    Technology
                    <br />
                    that moves
                    <br />
                    businesses forward.
                  </h3>

                  <p>
                    From innovative ideas to powerful digital products, we build
                    technology that creates measurable growth.
                  </p>

                  <Link
                    to="/portfolio"
                    className="wc-header__explore"
                    onClick={closeMenu}
                  >
                    Explore our work
                    <ArrowUpRight size={17} />
                  </Link>

                  <div className="wc-header__intro-badge">
                    <span className="wc-header__badge-dot" />
                    Building what's next
                  </div>
                </div>

                {/* SERVICE COLUMNS */}
                <div className="wc-header__mega-columns">
                  {services.map((group, index) => (
                    <div className="wc-header__mega-column" key={group.title}>
                      <div className="wc-header__column-heading">
                        <span className="wc-header__column-number">
                          0{index + 1}
                        </span>
                        <h4>{group.title}</h4>
                      </div>

                      <p>{group.description}</p>

                      {group.links.map((item) => {
                        const Icon = item.icon;

                        return (
                          <NavLink
                            to={item.path}
                            key={item.path}
                            onClick={closeMenu}
                            className="wc-header__service-link"
                          >
                            <span className="wc-header__service-icon">
                              <Icon size={17} strokeWidth={1.8} />
                            </span>

                            <span className="wc-header__service-name">
                              {item.name}
                            </span>

                            <ArrowUpRight
                              size={14}
                              className="wc-header__service-arrow"
                            />
                          </NavLink>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <NavLink to="/portfolio" onClick={closeMenu}>
            Portfolio
          </NavLink>

          <NavLink to="/bookings" onClick={closeMenu}>
            Bookings
          </NavLink>

          <Link
            to="/bookings"
            className="wc-header__mobile-cta"
            onClick={closeMenu}
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </Link>
        </nav>

        {/* DESKTOP CTA */}
        <Link to="/bookings" className="wc-header__cta" onClick={closeMenu}>
          Let's Talk
          <ArrowUpRight size={18} />
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          className="wc-header__toggle"
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setServicesOpen(false);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
