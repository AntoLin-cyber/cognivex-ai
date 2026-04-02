import { motion } from "framer-motion"
import { Link } from "react-router-dom"

function Home() {
  return (
    <div style={{
      fontFamily: "'Segoe UI', sans-serif",
      background: "#0f172a",
      color: "white",
      minHeight: "100vh",
      padding: "40px"
    }}>

      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", marginTop: "40px" }}
      >

        <h1 style={{
          fontSize: "50px",
          color: "#38bdf8",
          marginBottom: "10px"
        }}>
          Cognivex AI
        </h1>

        <h3 style={{ color: "#cbd5f5" }}>
          Cognitive Sustainability Monitoring Platform
        </h3>

        <p style={{
          maxWidth: "700px",
          margin: "20px auto",
          lineHeight: "1.6",
          color: "#94a3b8"
        }}>
          Analyze how humans interact with AI systems, track decision-making quality,
          and maintain a balance between automation and human intelligence.
        </p>

        {/* BUTTON */}
        <Link to="/dashboard">
          <button style={button}>
            View Dashboard →
          </button>
        </Link>

      </motion.div>

      {/* FEATURES SECTION */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ marginTop: "80px", textAlign: "center" }}
      >

        <h2 style={{ color: "#22c55e" }}>Core Features</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          maxWidth: "900px",
          margin: "40px auto"
        }}>

          <div style={card}>📊 Cognitive Sustainability Index</div>
          <div style={card}>🤖 AI Dependency Tracking</div>
          <div style={card}>🧠 Decision Intelligence Analysis</div>
          <div style={card}>📈 Real-time Analytics Dashboard</div>

        </div>
      </motion.div>

      {/* CALL TO ACTION */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          textAlign: "center",
          marginTop: "60px",
          padding: "30px",
          background: "#1e293b",
          borderRadius: "12px"
        }}
      >

        <h2 style={{ color: "#facc15" }}>
          Ready to Explore Cognitive Insights?
        </h2>

        <p style={{ color: "#94a3b8" }}>
          Dive into analytics and understand human-AI collaboration better.
        </p>

        <Link to="/dashboard">
          <button style={button}>
            Get Started 🚀
          </button>
        </Link>

      </motion.div>

    </div>
  )
}

const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  color: "#e2e8f0",
  fontWeight: "500"
}

const button = {
  marginTop: "20px",
  padding: "12px 24px",
  borderRadius: "8px",
  border: "none",
  background: "#38bdf8",
  color: "black",
  fontWeight: "600",
  cursor: "pointer"
}

export default Home