import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

/* Public Pages */
import Home from "./pages/Home";
import VerifyCertificate from "./pages/VerifyCertificate";
import About from "./pages/About";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";

/* Admin Pages */
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import CreateEvent from "./pages/CreateEvent";
import AddParticipants from "./pages/AddParticipants";
import GenerateCertificates from "./pages/GenerateCertificates";

/* Student Pages */
import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";
import StudentEvents from "./pages/StudentEvents";
import StudentCertificates from "./pages/StudentCertificates";
import StudentProfile from "./pages/StudentProfile";

/* Certificate */
import CertificateView from "./pages/CertificateView";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/verify" element={<VerifyCertificate />} />
        <Route path="/about" element={<About />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/create-event" element={<CreateEvent />} />
        <Route path="/admin/add-participants" element={<AddParticipants />} />
        <Route
          path="/admin/generate-certificates"
          element={<GenerateCertificates />}
        />

        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/events" element={<StudentEvents />} />
        <Route path="/student/certificates" element={<StudentCertificates />} />
        <Route path="/student/profile" element={<StudentProfile />} />

        {/* PUBLIC CERTIFICATE VIEW */}
        <Route
          path="/certificate/:certificateId"
          element={<CertificateView />}
        />
      </Routes>
    </BrowserRouter>
  );
}