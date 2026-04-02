import { Bar, Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js"
import { motion } from "framer-motion"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
)

function Dashboard() {

  const barData = {
    labels: ["Decision Accuracy", "Problem Solving", "Memory Recall"],
    datasets: [
      {
        label: "Performance %",
        data: [90, 75, 80],
        backgroundColor: ["#22c55e", "#3b82f6", "#f59e0b"],
      },
    ],
  }

  const pieData = {
    labels: ["Human Thinking", "AI Dependency"],
    datasets: [
      {
        data: [55, 45],
        backgroundColor: ["#10b981", "#ef4444"],
      },
    ],
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        background: "#0f172a",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
        textAlign: "center"
      }}
    >

      <h1 style={{ color: "#38bdf8", fontSize: "40px" }}>
        Cognivex AI Dashboard
      </h1>

      <p style={{
        maxWidth: "700px",
        margin: "20px auto",
        lineHeight: "1.6"
      }}>
        Monitor cognitive performance, decision-making efficiency, and
        human-AI interaction through real-time analytics.
      </p>

      {/* METRICS */}
      <h2 style={{ marginTop: "40px", color: "#facc15" }}>
        Cognitive Metrics
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
        maxWidth: "500px",
        margin: "20px auto"
      }}>
        <div style={card}>Problem Solving Speed</div>
        <div style={card}>Decision Accuracy</div>
        <div style={card}>Error Recovery Time</div>
        <div style={card}>Memory Recall</div>
      </div>

      {/* CHARTS */}
      <h2 style={{ marginTop: "40px", color: "#fb7185" }}>
        Analytics Dashboard
      </h2>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        flexWrap: "wrap",
        marginTop: "20px"
      }}>

        <div style={chartBox}>
          <Bar data={barData} />
        </div>

        <div style={chartBox}>
          <Pie data={pieData} />
        </div>

      </div>

      {/* CSI */}
      <h2 style={{ marginTop: "40px", color: "#4ade80" }}>
        Cognitive Sustainability Index (CSI)
      </h2>

      <h1 style={{
        color: "#22c55e",
        fontSize: "50px"
      }}>
        82%
      </h1>

    </motion.div>
  )
}

const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "12px",
  textAlign: "center" as const,
  color: "#e2e8f0",
  fontWeight: "500",
  fontSize: "16px"
}

const chartBox = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "12px",
  width: "300px"
}

export default Dashboard