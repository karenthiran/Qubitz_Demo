import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./Components/LandingPage";
import AddEvent from "./Components/adminSubContents/AddEvent";
import Events from "./Components/events/Events";
import { Login } from "./common/Login";
import PrivacyPolicy from "./common/PrivacyPolicy";
import ProtectedRoute from "./common/ProtectedRoute";
import ScrollTop from "./common/ScrollTop";
import TermsAndConditions from "./common/TermsAndConditions";
import AboutUs from "./pages/AboutUs";
import { ArtificialIntelligence } from "./pages/ArtificialIntelligence";
import Careers from "./pages/Careers";
import DigitalMarketing from "./pages/DigitalMarketing";
import ERPandCRM from "./pages/ERPandCRM";
import ExtendedTeams from "./pages/ExtendedTeams";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import QubitzAdmin from "./pages/QubitzAdmin";
import UIUX from "./pages/UIUX";
import WebDevelopment from "./pages/WebDevelopment";

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollTop />
        <Routes>
          <Route path='/' element={<LandingPage />}>
            <Route index element={<Home />} />
            <Route path='/aboutUs' element={<AboutUs />} />
            <Route path='/portfolio' element={<Portfolio />} />
            <Route path='/webDevelopment' element={<WebDevelopment />} />
            <Route
              path='/artificial-intelligence'
              element={<ArtificialIntelligence />}
            />
            <Route path='/careers' element={<Careers />} />
            <Route path='/uiux' element={<UIUX />} />
            <Route path='/digitalMarketing' element={<DigitalMarketing />} />
            <Route path='/extendedTeams' element={<ExtendedTeams />} />
            <Route path='/erpandcrm' element={<ERPandCRM />} />
            <Route path='/events/:id' element={<Events />} />
            <Route path='/privacypolicy' element={<PrivacyPolicy />} />
            <Route
              path='/termsandconditions'
              element={<TermsAndConditions />}
            />
          </Route>
          {/* Admin routes */}
          <Route
            path='/qubitzadmin'
            element={
              <ProtectedRoute>
                <QubitzAdmin />
              </ProtectedRoute>
            }
          />
          <Route path='/login' element={<Login />} />
          {/* FIX 1: Added missing slash */}
          <Route path='/qubitzadmin/add-event' element={<AddEvent />} />

          {/* FIX 2: Ensure this matches the link in ManageEvents.jsx */}
          <Route path='/admin/edit-event/:id' element={<AddEvent />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
