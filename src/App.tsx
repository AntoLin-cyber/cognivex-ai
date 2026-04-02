import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import About from "./pages/About"

function App() {
  return (
    <Router>

      {/* NAVBAR */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#0f172a",
        color: "white"
      }}>
        <h2>Cognivex AI</h2>

        <div style={{display:"flex", gap:"20px"}}>
          <Link to="/" style={link}>Home</Link>
          <Link to="/dashboard" style={link}>Dashboard</Link>
          <Link to="/about" style={link}>About</Link>
        </div>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>

    </Router>
  )
}

const link = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500"
}

export default App