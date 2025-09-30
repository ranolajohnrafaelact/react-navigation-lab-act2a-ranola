import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// About Page
function About() {
  return <h2 className="text-center mt-4">About Page</h2>;
}

// Contact Page
function Contact() {
  return <h2 className="text-center mt-4">Contact Page</h2>;
}

// Home Page
function Home() {
  return (
    <div className="text-center">
      {/* Heading */}
      <h2 className="mb-4">Welcome to the Home Page</h2>

      {/* Bootstrap alert */}
      <div className="alert alert-primary" role="alert">
        You have successfully landed on the Home Page!
      </div>

      {/* Links styled as buttons */}
      <p>
        <a
          href="https://react.dev"
          target="_blank"
          rel="noreferrer"
          className="btn btn-success m-2"
        >
          Go to React Docs
        </a>
      </p>
      <p>
        <a href="/files/guide.pdf" className="btn btn-warning m-2">
          Download Guide
        </a>
      </p>
      <p>
        <a href="#section1" className="btn btn-info m-2">
          Jump to Section 1
        </a>
        <a href="#section2" className="btn btn-secondary m-2">
          Jump to Section 2
        </a>
      </p>

      {/* Sections */}
      <div style={{ marginTop: "200px" }} id="section1">
        <h3 className="mt-5">Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>
      <div style={{ marginTop: "200px" }} id="section2">
        <h3 className="mt-5">Section 2</h3>
        <p>This is a specific point in the page.</p>
      </div>
    </div>
  );
}

// App Component
export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            My React Lab
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">
                  Services
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
