import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Layout from "./components/Layout";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminContact from "./pages/AdminContact";
import Gallery from "./pages/Gallery";

function App() {
  return (
    <Router>
      <Routes>

        <Route
  path="/admin-login"
  element={
    <Layout>
      <AdminLogin />
    </Layout>
  }
/>

        {/* HOME PAGE (transparent navbar inside Home.jsx) */}
        <Route
  path="/"
  element={
    <Layout hideNavbar>
      <Home />
    </Layout>
  }
/>


        {/* OTHER PAGES (normal navbar) */}
        
        <Route
          path="/booking"
          element={
            <Layout>
              <Booking />
            </Layout>
          }
        />

        <Route
          path="/contact"
          element={
            <Layout>
              <Contact />
            </Layout>
          }
        />

        <Route
  path="/admin"
  element={
    <ProtectedRoute>
      <Layout>
        <Admin />
      </Layout>
    </ProtectedRoute>
  }
/>

        <Route
  path="/admin-contacts"
  element={
    <ProtectedRoute>
      <Layout>
        <AdminContact />
      </Layout>
    </ProtectedRoute>
  }
/>

        <Route
  path="/gallery"
  element={
    <Layout>
      <Gallery />
    </Layout>
  }
/>


      </Routes>
    </Router>
  );
}

export default App;
