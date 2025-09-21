"use client"

import { useState, useEffect } from "react"
import {
  MdOutlineNotifications,
  MdOutlineSearch,
  MdOutlineChevronLeft,
  MdOutlineChevronRight,
  MdOutlineAssignment,
  MdOutlineCalendarMonth,
  MdOutlineBarChart,
  MdOutlineDirectionsRun,
  MdOutlineSettings,
  MdOutlineHome,
  MdSend,
} from "react-icons/md"
import { FaHeart, FaFileMedical, FaUserDoctor, FaLungs, FaBrain, FaRobot } from "react-icons/fa6"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

// Helper to generate random heart rate data (normal range 65–100 bpm)
const generateHeartRateData = () => {
  const baseRates = [60, 70, 80, 90, 95, 100]
  return baseRates.map((rate, index) => ({
    name: String(rate),
    value: Math.floor(Math.random() * 36) + 65, // 65–100 bpm
    time: `${8 + index}:00`,
  }))
}

const PatientDashboard = () => {
  const [activeTab, setActiveTab] = useState("diagnostics")
  const [activeDay, setActiveDay] = useState(2) // Tuesday
  const [heartRateData, setHeartRateData] = useState(generateHeartRateData())

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI health assistant. I can help analyze your health data, answer medical questions, and provide personalized recommendations. How can I assist you today?",
      sender: "ai",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  // Polling for heart rate data every 1.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRateData(generateHeartRateData())
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  // Get user info from localStorage (for header)
  const user = JSON.parse(localStorage.getItem("user") || '{"name": "John Doe"}')
  const firstChar = user?.name ? user.name.slice(0, 1) : "J"

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsLoading(true)

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputMessage,
          context: `Patient health data: Heart Rate: ${heartRateData[2]?.value || 78} BPM, Blood Oxygen: 98%, Blood Pressure: 120/80, BMI: 22.5`,
        }),
      })

      if (!response.ok) throw new Error("Failed to get AI response")

      const data = await response.json()

      const aiMessage = {
        id: Date.now() + 1,
        text: data.message,
        sender: "ai",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      console.error("Error sending message:", error)
      const errorMessage = {
        id: Date.now() + 1,
        text: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        sender: "ai",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case "diagnostics":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* Health Overview Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      padding: "0.75rem",
                      backgroundColor: "#fef2f2",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <FaHeart style={{ color: "#ef4444", fontSize: "1.25rem" }} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      backgroundColor: "#dcfce7",
                      color: "#15803d",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "9999px",
                    }}
                  >
                    Normal
                  </span>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827", marginBottom: "0.25rem" }}>
                  {heartRateData[2]?.value || 78}
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Heart Rate (BPM)</p>
              </div>

              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      padding: "0.75rem",
                      backgroundColor: "#eff6ff",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <FaLungs style={{ color: "#3b82f6", fontSize: "1.25rem" }} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      backgroundColor: "#dcfce7",
                      color: "#15803d",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "9999px",
                    }}
                  >
                    Good
                  </span>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827", marginBottom: "0.25rem" }}>
                  98%
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Blood Oxygen</p>
              </div>

              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      padding: "0.75rem",
                      backgroundColor: "#fff7ed",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <MdOutlineBarChart style={{ color: "#f97316", fontSize: "1.25rem" }} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      backgroundColor: "#fef3c7",
                      color: "#d97706",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "9999px",
                    }}
                  >
                    Monitor
                  </span>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827", marginBottom: "0.25rem" }}>
                  120/80
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Blood Pressure</p>
              </div>

              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      padding: "0.75rem",
                      backgroundColor: "#faf5ff",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <FaBrain style={{ color: "#a855f7", fontSize: "1.25rem" }} />
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      backgroundColor: "#dcfce7",
                      color: "#15803d",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "9999px",
                    }}
                  >
                    Normal
                  </span>
                </div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827", marginBottom: "0.25rem" }}>
                  22.5
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>BMI</p>
              </div>
            </div>

            {/* Body Diagnostics */}
            <div
              style={{
                backgroundColor: "white",
                padding: "2rem",
                borderRadius: "0.75rem",
                border: "1px solid #e5e7eb",
                boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.5rem",
                }}
              >
                <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111827" }}>Body Diagnostics</h2>
                <MdOutlineAssignment style={{ color: "#6b7280", fontSize: "1.5rem" }} />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: window.innerWidth < 1024 ? "column" : "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2rem",
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src="/placeholder-7yfe8.png"
                    alt="Human Body Diagram"
                    style={{ maxHeight: "400px", opacity: "0.8" }}
                  />

                  {/* Heart Rate Indicator */}
                  <div
                    style={{
                      position: "absolute",
                      top: "25%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      backgroundColor: "white",
                      borderRadius: "50%",
                      padding: "0.75rem",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    <FaHeart style={{ color: "#ef4444", fontSize: "1.25rem" }} />
                    <span
                      style={{
                        position: "absolute",
                        top: "-0.25rem",
                        right: "-0.25rem",
                        width: "0.75rem",
                        height: "0.75rem",
                        backgroundColor: "#ef4444",
                        borderRadius: "50%",
                        animation: "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
                      }}
                    ></span>
                  </div>

                  {/* BPM Display */}
                  <div
                    style={{
                      position: "absolute",
                      top: "33%",
                      right: "0",
                      backgroundColor: "white",
                      borderRadius: "0.5rem",
                      padding: "0.75rem",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    <span style={{ color: "#10b981", fontWeight: "bold", fontSize: "0.875rem" }}>
                      {heartRateData[2]?.value || 78} BPM
                    </span>
                  </div>
                </div>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%", maxWidth: "300px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "1rem",
                      backgroundColor: "#f9fafb",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <div
                      style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", backgroundColor: "#ef4444" }}
                    ></div>
                    <span style={{ fontSize: "0.875rem", fontWeight: "500", color: "#111827" }}>
                      Cardiovascular System
                    </span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "#15803d",
                        backgroundColor: "#dcfce7",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "9999px",
                        marginLeft: "auto",
                      }}
                    >
                      Normal
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "1rem",
                      backgroundColor: "#f9fafb",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <div
                      style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", backgroundColor: "#3b82f6" }}
                    ></div>
                    <span style={{ fontSize: "0.875rem", fontWeight: "500", color: "#111827" }}>
                      Respiratory System
                    </span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "#15803d",
                        backgroundColor: "#dcfce7",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "9999px",
                        marginLeft: "auto",
                      }}
                    >
                      Good
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "1rem",
                      backgroundColor: "#f9fafb",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <div
                      style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", backgroundColor: "#f97316" }}
                    ></div>
                    <span style={{ fontSize: "0.875rem", fontWeight: "500", color: "#111827" }}>Metabolic System</span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "#d97706",
                        backgroundColor: "#fef3c7",
                        padding: "0.25rem 0.5rem",
                        borderRadius: "9999px",
                        marginLeft: "auto",
                      }}
                    >
                      Monitor
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case "medical":
        return (
          <div
            style={{
              backgroundColor: "white",
              padding: "2rem",
              borderRadius: "0.75rem",
              border: "1px solid #e5e7eb",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            }}
          >
            <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111827", marginBottom: "1rem" }}>
              Medical Records
            </h2>
            <p style={{ color: "#6b7280" }}>Medical records and history will be displayed here.</p>
          </div>
        )
      case "ehr":
        return (
          <div
            style={{
              backgroundColor: "white",
              padding: "2rem",
              borderRadius: "0.75rem",
              border: "1px solid #e5e7eb",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
            }}
          >
            <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111827", marginBottom: "1rem" }}>
              Electronic Health Records
            </h2>
            <p style={{ color: "#6b7280" }}>EHR data and analytics will be displayed here.</p>
          </div>
        )
      case "ai-analysis":
        return (
          <div
            style={{
              backgroundColor: "white",
              padding: "1.5rem",
              borderRadius: "0.75rem",
              border: "1px solid #e5e7eb",
              boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
              height: "600px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    padding: "0.5rem",
                    backgroundColor: "#ecfdf5",
                    borderRadius: "0.5rem",
                  }}
                >
                  <FaRobot style={{ color: "#10b981", fontSize: "1.25rem" }} />
                </div>
                <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111827" }}>AI Health Assistant</h2>
              </div>
              <span
                style={{
                  fontSize: "0.75rem",
                  backgroundColor: "#ecfdf5",
                  color: "#059669",
                  padding: "0.25rem 0.5rem",
                  borderRadius: "9999px",
                }}
              >
                Online
              </span>
            </div>

            <div
              style={{
                flex: "1",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                marginBottom: "1rem",
                paddingRight: "0.5rem",
              }}
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    display: "flex",
                    justifyContent: message.sender === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "80%",
                      padding: "1rem",
                      borderRadius: "0.5rem",
                      backgroundColor: message.sender === "user" ? "#10b981" : "#f9fafb",
                      color: message.sender === "user" ? "white" : "#111827",
                    }}
                  >
                    <p style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>{message.text}</p>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        marginTop: "0.5rem",
                        color: message.sender === "user" ? "rgba(255, 255, 255, 0.7)" : "#6b7280",
                      }}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div style={{ backgroundColor: "#f9fafb", padding: "1rem", borderRadius: "0.5rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <div
                        style={{
                          width: "0.5rem",
                          height: "0.5rem",
                          backgroundColor: "#10b981",
                          borderRadius: "50%",
                          animation: "bounce 1s infinite",
                        }}
                      ></div>
                      <div
                        style={{
                          width: "0.5rem",
                          height: "0.5rem",
                          backgroundColor: "#10b981",
                          borderRadius: "50%",
                          animation: "bounce 1s infinite",
                          animationDelay: "0.1s",
                        }}
                      ></div>
                      <div
                        style={{
                          width: "0.5rem",
                          height: "0.5rem",
                          backgroundColor: "#10b981",
                          borderRadius: "50%",
                          animation: "bounce 1s infinite",
                          animationDelay: "0.2s",
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.75rem",
                backgroundColor: "#f9fafb",
                borderRadius: "0.5rem",
              }}
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask about your health, symptoms, or get recommendations..."
                style={{
                  flex: "1",
                  backgroundColor: "transparent",
                  border: "none",
                  outline: "none",
                  fontSize: "0.875rem",
                  color: "#111827",
                }}
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isLoading}
                style={{
                  padding: "0.5rem",
                  backgroundColor: "#10b981",
                  color: "white",
                  borderRadius: "0.5rem",
                  border: "none",
                  cursor: "pointer",
                  opacity: !inputMessage.trim() || isLoading ? "0.5" : "1",
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#059669")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#10b981")}
              >
                <MdSend size={16} />
              </button>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      {/* Sidebar */}
      <div
        style={{
          display: window.innerWidth < 1024 ? "none" : "flex",
          flexDirection: "column",
          width: "5rem",
          backgroundColor: "#ffffff",
          borderRight: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "1.5rem 0",
            gap: "1.5rem",
          }}
        >
          <div
            style={{
              padding: "0.75rem",
              backgroundColor: "#10b981",
              borderRadius: "0.75rem",
            }}
          >
            <span style={{ color: "white", fontWeight: "bold", fontSize: "1.5rem" }}>H</span>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <button
              style={{
                padding: "0.75rem",
                borderRadius: "0.75rem",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              <MdOutlineHome style={{ color: "#6b7280", fontSize: "1.5rem" }} />
            </button>
            <button
              style={{
                padding: "0.75rem",
                borderRadius: "0.75rem",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              <MdOutlineAssignment style={{ color: "#6b7280", fontSize: "1.5rem" }} />
            </button>
            <button
              style={{
                padding: "0.75rem",
                borderRadius: "0.75rem",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              <MdOutlineCalendarMonth style={{ color: "#6b7280", fontSize: "1.5rem" }} />
            </button>
            <button
              style={{
                padding: "0.75rem",
                borderRadius: "0.75rem",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              <MdOutlineBarChart style={{ color: "#6b7280", fontSize: "1.5rem" }} />
            </button>
            <button
              style={{
                padding: "0.75rem",
                borderRadius: "0.75rem",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
            >
              <MdOutlineDirectionsRun style={{ color: "#6b7280", fontSize: "1.5rem" }} />
            </button>
          </nav>
        </div>

        <div style={{ marginTop: "auto", padding: "1.5rem" }}>
          <button
            style={{
              padding: "0.75rem",
              borderRadius: "0.75rem",
              backgroundColor: "transparent",
              border: "none",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
          >
            <MdOutlineSettings style={{ color: "#6b7280", fontSize: "1.5rem" }} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: "1", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <header
          style={{
            backgroundColor: "white",
            borderBottom: "1px solid #e5e7eb",
            padding: "1rem 1.5rem",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: window.innerWidth < 640 ? "column" : "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div>
                <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827" }}>Welcome back, {user?.name}</h1>
                <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Here's your health overview for today</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ position: "relative" }}>
                <MdOutlineSearch
                  style={{
                    position: "absolute",
                    left: "0.75rem",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6b7280",
                    fontSize: "1.25rem",
                  }}
                />
                <input
                  type="text"
                  placeholder="Search dashboard..."
                  style={{
                    paddingLeft: "2.5rem",
                    paddingRight: "1rem",
                    paddingTop: "0.5rem",
                    paddingBottom: "0.5rem",
                    backgroundColor: "white",
                    border: "1px solid #d1d5db",
                    borderRadius: "0.5rem",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#10b981")}
                  onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                />
              </div>

              <button
                style={{
                  padding: "0.5rem",
                  backgroundColor: "transparent",
                  border: "none",
                  borderRadius: "0.5rem",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
              >
                <MdOutlineNotifications style={{ color: "#6b7280", fontSize: "1.5rem" }} />
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ textAlign: "right", display: window.innerWidth < 640 ? "none" : "block" }}>
                  <p style={{ fontSize: "0.875rem", fontWeight: "500", color: "#111827" }}>{user?.name}</p>
                  <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>Patient</p>
                </div>
                <div
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    backgroundColor: "#10b981",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ color: "white", fontWeight: "600" }}>{firstChar}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div style={{ flex: "1", padding: "1.5rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: window.innerWidth < 1280 ? "1fr" : "3fr 1fr",
              gap: "1.5rem",
            }}
          >
            {/* Main Content Area */}
            <div>
              {/* Tab Navigation */}
              <nav
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                  padding: "0.25rem",
                  backgroundColor: "#f3f4f6",
                  borderRadius: "0.5rem",
                }}
              >
                {[
                  { id: "diagnostics", label: "Diagnostics" },
                  { id: "medical", label: "Medical" },
                  { id: "ehr", label: "EHR" },
                  { id: "ai-analysis", label: "AI Analysis" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      padding: "0.5rem 1rem",
                      borderRadius: "0.375rem",
                      fontSize: "0.875rem",
                      fontWeight: "500",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      backgroundColor: activeTab === tab.id ? "#10b981" : "transparent",
                      color: activeTab === tab.id ? "white" : "#6b7280",
                      boxShadow: activeTab === tab.id ? "0 1px 3px 0 rgba(0, 0, 0, 0.1)" : "none",
                    }}
                    onMouseOver={(e) => {
                      if (activeTab !== tab.id) {
                        e.target.style.color = "#111827"
                        e.target.style.backgroundColor = "white"
                      }
                    }}
                    onMouseOut={(e) => {
                      if (activeTab !== tab.id) {
                        e.target.style.color = "#6b7280"
                        e.target.style.backgroundColor = "transparent"
                      }
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>

              {renderContent()}
            </div>

            {/* Right Sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {/* Schedule Calendar */}
              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <h2 style={{ fontSize: "1.125rem", fontWeight: "600", color: "#111827" }}>Schedule</h2>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <button
                      style={{
                        padding: "0.25rem",
                        backgroundColor: "transparent",
                        border: "none",
                        borderRadius: "0.25rem",
                        cursor: "pointer",
                        transition: "background-color 0.2s",
                      }}
                      onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
                      onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
                    >
                      <MdOutlineChevronLeft style={{ color: "#6b7280", fontSize: "1.25rem" }} />
                    </button>
                    <button
                      style={{
                        padding: "0.25rem",
                        backgroundColor: "transparent",
                        border: "none",
                        borderRadius: "0.25rem",
                        cursor: "pointer",
                        transition: "background-color 0.2s",
                      }}
                      onMouseOver={(e) => (e.target.style.backgroundColor = "#f3f4f6")}
                      onMouseOut={(e) => (e.target.style.backgroundColor = "transparent")}
                    >
                      <MdOutlineChevronRight style={{ color: "#6b7280", fontSize: "1.25rem" }} />
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                  <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>September 2024</p>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(7, 1fr)",
                    gap: "0.25rem",
                    textAlign: "center",
                  }}
                >
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                    <div
                      key={index}
                      style={{
                        fontSize: "0.75rem",
                        color: "#6b7280",
                        fontWeight: "500",
                        padding: "0.5rem",
                      }}
                    >
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 30 }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveDay(i + 1)}
                      style={{
                        padding: "0.5rem",
                        fontSize: "0.875rem",
                        borderRadius: "0.5rem",
                        border: "none",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        backgroundColor: activeDay === i + 1 ? "#10b981" : "transparent",
                        color: activeDay === i + 1 ? "white" : "#111827",
                      }}
                      onMouseOver={(e) => {
                        if (activeDay !== i + 1) {
                          e.target.style.backgroundColor = "#f3f4f6"
                        }
                      }}
                      onMouseOut={(e) => {
                        if (activeDay !== i + 1) {
                          e.target.style.backgroundColor = "transparent"
                        }
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <h2 style={{ fontSize: "1.125rem", fontWeight: "600", color: "#111827", marginBottom: "1rem" }}>
                  Upcoming
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "1rem",
                      backgroundColor: "#f9fafb",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <div
                      style={{
                        padding: "0.5rem",
                        backgroundColor: "#faf5ff",
                        borderRadius: "0.5rem",
                      }}
                    >
                      <FaFileMedical style={{ color: "#a855f7", fontSize: "1.25rem" }} />
                    </div>
                    <div style={{ flex: "1" }}>
                      <h4 style={{ fontWeight: "500", color: "#111827" }}>Medication</h4>
                      <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Psylocibin X - 250mg</p>
                      <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>Before eating</p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "1rem",
                      backgroundColor: "#f9fafb",
                      borderRadius: "0.5rem",
                    }}
                  >
                    <div
                      style={{
                        padding: "0.5rem",
                        backgroundColor: "#eff6ff",
                        borderRadius: "0.5rem",
                      }}
                    >
                      <FaUserDoctor style={{ color: "#3b82f6", fontSize: "1.25rem" }} />
                    </div>
                    <div style={{ flex: "1" }}>
                      <h4 style={{ fontWeight: "500", color: "#111827" }}>Dr. White</h4>
                      <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>General Checkup</p>
                      <p style={{ fontSize: "0.75rem", color: "#6b7280" }}>Tomorrow, 2:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Score Chart */}
              <div
                style={{
                  backgroundColor: "white",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <h2 style={{ fontSize: "1.125rem", fontWeight: "600", color: "#111827" }}>Health Score</h2>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      backgroundColor: "#dcfce7",
                      color: "#15803d",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "9999px",
                    }}
                  >
                    Excellent
                  </span>
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <span style={{ fontSize: "1.875rem", fontWeight: "bold", color: "#111827" }}>87.5%</span>
                  <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>Overall health score</p>
                </div>

                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={heartRateData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 12 }} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ fill: "#10b981", strokeWidth: 2 }}
                      activeDot={{ r: 6, fill: "#10b981" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Connect Device CTA */}
              <div
                style={{
                  background: "linear-gradient(to right, #10b981, #059669)",
                  padding: "1.5rem",
                  borderRadius: "0.75rem",
                  textAlign: "center",
                }}
              >
                <h3 style={{ fontSize: "1.125rem", fontWeight: "600", color: "white", marginBottom: "0.5rem" }}>
                  Connect Your Device
                </h3>
                <p style={{ fontSize: "0.875rem", color: "rgba(255, 255, 255, 0.8)", marginBottom: "1rem" }}>
                  Sync your smartwatch for real-time health monitoring
                </p>
                <button
                  style={{
                    backgroundColor: "white",
                    color: "#10b981",
                    padding: "0.5rem 1.5rem",
                    borderRadius: "0.5rem",
                    fontWeight: "500",
                    border: "none",
                    cursor: "pointer",
                    transition: "background-color 0.2s",
                  }}
                  onMouseOver={(e) => (e.target.style.backgroundColor = "#f9fafb")}
                  onMouseOut={(e) => (e.target.style.backgroundColor = "white")}
                >
                  Connect Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(-25%);
            animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
          }
          50% {
            transform: none;
            animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          }
        }
      `}</style>
    </div>
  )
}

export default PatientDashboard
