import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Badge
} from "react-bootstrap";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { FaArrowUp, FaArrowDown, FaEye, FaRobot, FaCog, FaMicrochip, FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const formatNumber = (num) => {
    if (!num) return "0";
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Static data for robotics competitions
  const summaryCards = [
    {
      title: "Total Competitions",
      value: "156",
      percent: "+22%",
      icon: <FaArrowUp />,
      color: "success",
      bigicon: <FaRobot size={35} />,
    },
    {
      title: "Active Participants",
      value: "2,847",
      percent: "+18%",
      icon: <FaArrowUp />,
      color: "success",
      bigicon: <FaUsers size={35} />,
    },
    {
      title: "Total Revenue",
      value: `₹ ${formatNumber(1250000)}`,
      percent: "+25%",
      icon: <FaArrowUp />,
      color: "success",
      bigicon: <FaCog size={35} />,
    },
    {
      title: "Pending Registrations",
      value: "23",
      percent: "-5%",
      icon: <FaArrowDown />,
      color: "danger",
      bigicon: <FaMicrochip size={35} />,
    },
  ];

  // Static chart data
  const chartData = [
    { month: 'Jan', Competitions: 12, Participants: 245, Revenue: 85000 },
    { month: 'Feb', Competitions: 15, Participants: 320, Revenue: 125000 },
    { month: 'Mar', Competitions: 18, Participants: 410, Revenue: 165000 },
    { month: 'Apr', Competitions: 14, Participants: 380, Revenue: 145000 },
    { month: 'May', Participants: 450, Revenue: 185000 },
    { month: 'Jun', Competitions: 20, Participants: 520, Revenue: 220000 },
    { month: 'Jul', Competitions: 16, Participants: 390, Revenue: 155000 },
    { month: 'Aug', Competitions: 22, Participants: 580, Revenue: 245000 },
    { month: 'Sep', Competitions: 19, Participants: 465, Revenue: 195000 },
    { month: 'Oct', Competitions: 25, Participants: 620, Revenue: 285000 },
    { month: 'Nov', Competitions: 21, Participants: 510, Revenue: 225000 },
    { month: 'Dec', Competitions: 18, Participants: 445, Revenue: 175000 }
  ];

  // Static recent registrations
  const recentRegistrations = [
    {
      id: 1,
      participantName: "Arjun Sharma",
      competition: "AI Robotics Challenge",
      category: "IT Professional",
      registrationDate: "2024-03-15",
      status: "Confirmed",
      amount: "₹1,500"
    },
    {
      id: 2,
      participantName: "Priya Patel",
      competition: "College Robo Soccer",
      category: "College",
      registrationDate: "2024-03-14",
      status: "Pending",
      amount: "₹800"
    },
    {
      id: 3,
      participantName: "Rahul Kumar",
      competition: "Open Innovation Hackathon",
      category: "Open",
      registrationDate: "2024-03-13",
      status: "Confirmed",
      amount: "₹2,000"
    },
    {
      id: 4,
      participantName: "Sneha Reddy",
      competition: "Drone Programming Contest",
      category: "IT Professional",
      registrationDate: "2024-03-12",
      status: "Confirmed",
      amount: "₹1,200"
    },
    {
      id: 5,
      participantName: "Vikash Singh",
      competition: "College Bot Battle",
      category: "College",
      registrationDate: "2024-03-11",
      status: "Pending",
      amount: "₹600"
    }
  ];

  // Static pending approvals
  const pendingApprovals = [
    {
      id: 1,
      participantName: "Amit Gupta",
      competition: "AI Robotics Challenge",
      category: "IT Professional",
      submissionDate: "2024-03-15",
      reason: "Payment verification pending"
    },
    {
      id: 2,
      participantName: "Kavya Nair",
      competition: "College Innovation Fair",
      category: "College",
      submissionDate: "2024-03-14",
      reason: "Document verification required"
    },
    {
      id: 3,
      participantName: "Rohit Mehta",
      competition: "Open Robotics Expo",
      category: "Open",
      submissionDate: "2024-03-13",
      reason: "Team member details incomplete"
    }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return <Badge bg="success">Confirmed</Badge>;
      case 'Pending':
        return <Badge bg="warning">Pending</Badge>;
      case 'Cancelled':
        return <Badge bg="danger">Cancelled</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'IT Professional':
        return <Badge bg="primary">IT Professional</Badge>;
      case 'College':
        return <Badge bg="info">College</Badge>;
      case 'Open':
        return <Badge bg="warning">Open</Badge>;
      default:
        return <Badge bg="secondary">{category}</Badge>;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };
  return (
    <Container
      fluid
      className="p-2 p-md-4 pt-0"
      style={{ 
        // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
        minHeight: "100vh" 
      }}
    >
      <div className="mb-4">
        <h2 className="h3 fw-bold text-dark mb-1">RoboHub Admin Dashboard</h2>
        <p className="text-dark-50">Manage robotics competitions and participants</p>
      </div>
      
      <>
          <Row className="mb-4">
            {summaryCards.map((card, index) => (
              <Col key={index} xs={12} sm={6} lg={3} className="mb-3">
                <Card className="shadow border-0 rounded-3 h-100" style={{ backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
                  <Card.Body className="d-flex justify-content-between">
                    <div className="mt-2">
                      <div className="table-data">{card.title}</div>
                      <div className="card-value">{card.value}</div>
                      <div
                        className={`d-flex align-items-center gap-1 text-${card.color} fw-semibold`}
                      >
                        <div
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            paddingLeft: "6px",
                            paddingRight: "6px",
                            paddingTop: "4px",
                            paddingBottom: "4px",
                            borderRadius: "50%",
                            backgroundColor:
                              card.color === "danger" ? "#FFD9D7" : "#B5FFCE", // red vs blue background
                          }}
                        >
                          <span
                            style={{
                              display: "inline-block",
                              transform:
                                card.color === "danger"
                                  ? "rotate(45deg)"
                                  : "rotate(-45deg)",
                              transition: "transform 0.3s ease",
                            }}
                          >
                            {card.icon}
                          </span>
                        </div>

                        <span className="small">{card.percent}</span>
                      </div>
                    </div>
                    <div className=" mb-2 text-end">
                      <div className="mb-4 text-end text-dark">
                        {card.bigicon}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <Row className="mb-4">
            <Col xs={12} lg={7} className="mb-4 mb-lg-0">
              <Card className="shadow border-0 rounded-3" style={{ backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
                <Card.Body>
                  <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-sm-center mb-4">
                    <h6
                      className="mb-2 mb-sm-0"
                      style={{ fontSize: "18px", fontWeight: "700", color: "#1f2937" }}
                    >
                      Competition & Revenue Overview
                    </h6>
                  </div>

                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={chartData} margin={{ top: 20, right: 20, left: 50, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={{ stroke: "#d1d5db" }}
                        tick={{ fill: "#374151", fontSize: 14, fontWeight: "600" }}
                        interval={0}
                        height={50}
                        padding={{ left: 10, right: 10 }}
                      />
                      <YAxis
                        type="number"
                        domain={[0, 30]}
                        allowDecimals={false}
                        tickLine={false}
                        axisLine={{ stroke: "#d1d5db" }}
                        width={50}
                        tick={{ fill: "#374151", fontSize: 14, fontWeight: "500" }}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "white", border: "1px solid #e5e7eb", borderRadius: "8px" }}
                        cursor={{ fill: "transparent" }}
                        content={({ label, payload }) => {
                          if (payload && payload.length > 0) {
                            const dataPoint = payload[0].payload;
                            return (
                              <div
                                style={{
                                  backgroundColor: "#fff",
                                  border: "1px solid #e5e7eb",
                                  borderRadius: "8px",
                                  padding: "12px",
                                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                                  fontSize: "14px",
                                }}
                              >
                                <p style={{ margin: 0, fontWeight: "600", marginBottom: "8px" }}>Month: {label}</p>
                                <p style={{ margin: 0, color: "#3b82f6", marginBottom: "4px" }}>Competitions: {dataPoint.Competitions}</p>
                                <p style={{ margin: 0, color: "#10b981", marginBottom: "4px" }}>Participants: {dataPoint.Participants}</p>
                                <p style={{ margin: 0, fontWeight: "600", color: "#f59e0b" }}>
                                  Revenue: ₹{(dataPoint.Revenue || 0).toLocaleString()}
                                </p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Bar
                        dataKey="Competitions"
                        name="Competitions"
                        fill="#667eea"
                        barSize={25}
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>

                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} lg={5}>
              <Card className="shadow border-0 rounded-3" style={{ backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
                <Card.Body>
                  <div className="d-flex justify-content-between">
                    <h6
                      className="mb-3"
                      style={{ fontSize: "20px", fontWeight: "600" }}
                    >
                      Pending Approvals
                    </h6>
                    <Link
                      to="/admin/approvals"
                      className="dashboard-viewmore"
                    >
                      View More
                    </Link>
                  </div>
                  <div
                    className="custom-scroll-container p-0"
                    style={{
                      height: "300px",
                      overflowY: "auto",
                    }}
                  >
                    {pendingApprovals?.length > 0 ? (
                      <div className="d-flex flex-column gap-3">
                        {pendingApprovals.map((item, idx) => (
                          <div key={item.id} className="border rounded p-3 bg-light">
                            <div className="d-flex justify-content-between align-items-start mb-2">
                              <div>
                                <h6 className="mb-1 fw-bold">{item.participantName}</h6>
                                <p className="mb-1 text-muted small">{item.competition}</p>
                                {getCategoryBadge(item.category)}
                              </div>
                              <div className="text-end">
                                <small className="text-muted">{formatDate(item.submissionDate)}</small>
                              </div>
                            </div>
                            <div className="mb-2">
                              <small className="text-warning">
                                <strong>Reason:</strong> {item.reason}
                              </small>
                            </div>
                            <div className="d-flex gap-2">
                              <button className="btn btn-success btn-sm">
                                Approve
                              </button>
                              <button className="btn btn-danger btn-sm">
                                Reject
                              </button>
                              <button className="btn btn-outline-primary btn-sm">
                                <FaEye size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="d-flex text-muted small justify-content-center align-items-center mt-5 pt-5">
                        No pending approvals found!
                      </div>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col>
              <Card className="shadow-sm border-0 rounded-3" style={{ backgroundColor: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)" }}>
                <Card.Body>
                  <div className="d-flex justify-content-between mb-2">
                    <h6
                      className="mb-3"
                      style={{ fontSize: "20px", fontWeight: "600" }}
                    >
                      Recent Registrations
                    </h6>
                    <Link to="/admin/registrations" className="dashboard-viewmore">
                      View More
                    </Link>
                  </div>
                  {recentRegistrations?.length > 0 ? (
                    <>
                      {/* Desktop Table */}
                      <div className="custom-scroll-container d-none d-md-block">
                        <Table
                          responsive
                          borderless
                          size="sm"
                          className="custom-table"
                        >
                          <thead>
                            <tr className="text-center">
                              <th>Sr No.</th>
                              <th>Participant</th>
                              <th>Competition</th>
                              <th>Category</th>
                              <th>Date</th>
                              <th>Status</th>
                              <th>Amount</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {recentRegistrations?.map((item, idx) => (
                              <tr
                                key={item.id}
                                className="table-data border-bottom align-middle text-center"
                              >
                                <td>{idx + 1}</td>
                                <td className="text-truncate" style={{ maxWidth: "120px" }}>
                                  {item.participantName}
                                </td>
                                <td className="text-truncate" style={{ maxWidth: "150px" }}>
                                  {item.competition}
                                </td>
                                <td>
                                  {getCategoryBadge(item.category)}
                                </td>
                                <td>
                                  <small>{formatDate(item.registrationDate)}</small>
                                </td>
                                <td>
                                  {getStatusBadge(item.status)}
                                </td>
                                <td className="fw-bold text-success">
                                  {item.amount}
                                </td>
                                <td style={{ cursor: "pointer" }}>
                                  <FaEye
                                    className="text-primary"
                                    size={16}
                                    title="View Details"
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>

                      {/* Mobile Card Layout */}
                      <div className="mobile-card-table d-block d-md-none">
                        {recentRegistrations?.map((item) => (
                          <div key={item.id} className="card mb-3">
                            <div className="card-body">
                              <div className="d-flex justify-content-between align-items-start mb-2">
                                <h6 className="fw-bold mb-1">{item.participantName}</h6>
                                {getStatusBadge(item.status)}
                              </div>
                              <p className="mb-1 text-muted small">{item.competition}</p>
                              <div className="mb-2">
                                {getCategoryBadge(item.category)}
                              </div>
                              <div className="d-flex justify-content-between align-items-center">
                                <div>
                                  <small className="text-muted">{formatDate(item.registrationDate)}</small>
                                </div>
                                <div className="d-flex align-items-center gap-2">
                                  <span className="fw-bold text-success">{item.amount}</span>
                                  <FaEye className="text-primary" size={16} />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div
                      className="d-flex text-muted small justify-content-center align-items-center"
                      style={{ height: "20vh" }}
                    >
                      No recent registrations found
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
    </Container>
  );
};

export default AdminDashboard;