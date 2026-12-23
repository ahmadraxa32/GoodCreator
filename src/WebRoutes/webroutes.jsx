import { Routes, Route } from "react-router-dom";
import SaasPage from "../Pages/SaasPages/saas";
import Bookings from "../Pages/BookingPage/Bookings";
import Portfolio from "../Pages/Portfolio/Portfolio";
import HireDevelopers from "../Pages/hire_devloper/HireDevelopers";
import DotNetDevelopment from "../Pages/Dot_net/DotNetDevelopment";
import AppModernization from "../Pages/App Modernization/AppModernization";
import ReferralPage from "../Pages/Refferal Page/ReferralPage";
import Home from "../Pages/Home/home";
import DiscoveryPhase from "../Pages/DiscoveryPhase/DiscoveryPhase";
import FullCycleDevelopment from "../Pages/FullCycleDevelopment/FullCycleDevelopment";
import ITConsulting from "../Pages/ITConsulting/ITConsulting";
import MvpDevelopment from "../Pages/MvpDevelopment/MvpDevelopment";
import Shopify from "../Pages/Shopify/Shopify";
import UIUXDesign from "../Pages/UIUX/UIUX";
import MysteryShopping from "../Pages/MysteryShopping/MysteryShopping";
import WebMaintenance from "../Pages/WebMaintenance/WebMaintenance";
import WebsiteRedesign from "../Pages/WebsiteRedesign/WebsiteRedesign";
import WellCreatorPOS from "../Pages/POS/POS";
import Hrm from "../Pages/HRM/HRM";
import NetworkPage from "../Pages/Network/Network";
const WebRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/saas-page" element={<SaasPage />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/dotNetDev" element={<DotNetDevelopment />} />
      <Route path="/hire-a-devloper" element={<HireDevelopers />} />
      <Route path="/app-modernization" element={<AppModernization />} />
      <Route path="/refferal" element={<ReferralPage />} />
      <Route path="/discovery-phase" element={<DiscoveryPhase />} />
      <Route
        path="/full-cycle-development"
        element={<FullCycleDevelopment />}
      />
      <Route path="/it-consulting" element={<ITConsulting />} />
      <Route path="/mvp-development" element={<MvpDevelopment />} />
      <Route path="/shopify-development" element={<Shopify />} />
      <Route path="/uiux-devlopment" element={<UIUXDesign />} />
      <Route path="/mystery-shopping" element={<MysteryShopping />} />
      <Route path="/web-maintenance" element={<WebMaintenance />} />
      <Route path="/website-redesign" element={<WebsiteRedesign />} />
      <Route path="/pos" element={<WellCreatorPOS />} />
      <Route path="/hrm" element={<Hrm />} />
      <Route path="/network" element={<NetworkPage />} />
    </Routes>
  );
};

export default WebRoutes;
