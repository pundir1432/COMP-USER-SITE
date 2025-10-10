import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Table,
  Badge,
} from "react-bootstrap";
import { AppBar, Tabs, Tab, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { FaEye, FaPlus, FaRobot } from "react-icons/fa";
import Pagination from "../../../helpers/Pagination";

const AllParticipated = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [tab, setTab] = useState(0);

  // Static data for robotics competitions
  const participations = {
    upcoming: [
      {
        id: 1,
        participantName: "Arjun Sharma",
        email: "arjun.sharma@email.com",
        phone: "+91 9876543210",
        competition: "AI Robotics Challenge 2024",
        category: "IT Professional",
        registrationDate: "2024-03-10",
        eventDate: "2024-03-25",
        status: "Confirmed",
        amount: 1500,
        teamSize: 3
      },
      {
        id: 2,
        participantName: "Priya Patel",
        email: "priya.patel@email.com",
        phone: "+91 9876543211",
        competition: "College Robo Soccer Cup",
        category: "College",
        registrationDate: "2024-03-12",
        eventDate: "2024-03-28",
        status: "Pending Payment",
        amount: 800,
        teamSize: 4
      },
      {
        id: 3,
        participantName: "Rahul Kumar",
        email: "rahul.kumar@email.com",
        phone: "+91 9876543212",
        competition: "Drone Programming Contest",
        category: "IT Professional",
        registrationDate: "2024-03-14",
        eventDate: "2024-04-02",
        status: "Confirmed",
        amount: 1200,
        teamSize: 2
      }
    ],
    completed: [
      {
        id: 4,
        participantName: "Sneha Reddy",
        email: "sneha.reddy@email.com",
        phone: "+91 9876543213",
        competition: "Open Innovation Hackathon",
        category: "Open",
        registrationDate: "2024-02-15",
        eventDate: "2024-02-28",
        status: "Completed",
        result: "2nd Place",
        amount: 2000,
        teamSize: 5
      },
      {
        id: 5,
        participantName: "Vikash Singh",
        email: "vikash.singh@email.com",
        phone: "+91 9876543214",
        competition: "College Bot Battle Arena",
        category: "College",
        registrationDate: "2024-02-10",
        eventDate: "2024-02-25",
        status: "Completed",
        result: "Participated",
        amount: 600,
        teamSize: 3
      }
    ]
  };

  const statusList = ["upcoming", "completed"];
  const currentParticipations = participations[statusList[tab]];
  const defaultLimit = 10;
  const totalRecords = currentParticipations.length;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const getStatusBadge = (status, result = null) => {
    switch (status) {
      case 'Confirmed':
        return <Badge bg="success">Confirmed</Badge>;
      case 'Pending Payment':
        return <Badge bg="warning">Pending Payment</Badge>;
      case 'Completed':
        return result ? <Badge bg="primary">{result}</Badge> : <Badge bg="primary">Completed</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getCategoryBadge = (category) => {
    switch (category) {
      case 'IT Professional':
        return <Badge bg="info">IT Professional</Badge>;
      case 'College':
        return <Badge bg="success">College</Badge>;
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
    <Container fluid className="px-2 px-md-4">
      {/* Heading & Add Participation Button */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4
          className="fw-bold mb-0"
          style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)" }}
        >
          All Participations
        </h4>
        <button
          className="d-flex align-items-center position-relative p-0 border-0"
          style={{
            borderRadius: "20px 10px 10px 20px",
            background: "none",
            overflow: "hidden",
            cursor: "pointer",
            transition: "all 0.3s ease",
            flexShrink: 0,
          }}
          onClick={() => {
            navigate("/admin/add-participated");
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.9";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <div
            className="p-1 rounded-circle bg-light"
            style={{ position: "relative", left: "10px" }}
          >
            <div
              className="d-flex justify-content-center align-items-center text-white fw-bold"
              style={{
                backgroundColor: "#667eea",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                fontSize: "20px",
              }}
            >
              <FaPlus size={16} />
            </div>
          </div>
          <div
            className="d-flex align-items-center text-white fw-medium rounded-end-3"
            style={{
              backgroundColor: "#667eea",
              padding: "0 16px",
              height: "36px",
              fontSize: "14px",
              fontFamily: "Nunito, sans-serif",
            }}
          >
            Add Participation
          </div>
        </button>
      </div>

      <Row className="mb-3">
        <Col xs={12}>
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-start align-lg-center gap-3">
            <Box sx={{ bgcolor: "white", width: { xs: "100%", lg: "auto" } }}>
              <AppBar
                position="static"
                color="default"
                className="bg-white border-bottom border-light"
                elevation={0}
              >
                <Tabs
                  value={tab}
                  onChange={(_, v) => {
                    setTab(v);
                    setCurrentPage(1);
                  }}
                  indicatorColor="primary"
                  textColor="primary"
                  variant="fullWidth"
                  sx={{
                    "& .MuiTab-root": {
                      fontSize: { xs: "13px", sm: "14px", lg: "15px" },
                      minWidth: { xs: "100px", sm: "120px" },
                      textTransform: "none",
                    },
                  }}
                >
                  <Tab className="fw-medium table-data" label="Upcoming" />
                  <Tab className="fw-medium table-data" label="Completed" />
                </Tabs>
              </AppBar>
            </Box>
          </div>
        </Col>
      </Row>
      <Row>
        <Col xs={12}>
          <div className="bg-white rounded shadow-sm p-2 p-md-3">
            <h6 className="mb-3 tabel-title fs-6">
              {tab === 0 ? "Upcoming Participations" : "Completed Participations"}
            </h6>

            {currentParticipations.length > 0 ? (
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
                        <th className="d-lg-table-cell">Sr No.</th>
                        <th className="d-none d-lg-table-cell">Participant</th>
                        <th className="d-lg-none">Name</th>
                        <th className="d-none d-md-table-cell">Contact</th>
                        <th>Competition</th>
                        <th className="d-none d-lg-table-cell">Category</th>
                        <th className="d-none d-lg-table-cell">Event Date</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentParticipations?.map((item, idx) => (
                        <tr
                          key={item.id}
                          className="table-data border-bottom align-middle text-center"
                        >
                          <td className="text-truncate" style={{ maxWidth: "120px" }}>
                            {idx + 1}
                          </td>
                          <td className="text-truncate" style={{ maxWidth: "120px" }}>
                            {item.participantName}
                          </td>
                          <td className="d-none d-md-table-cell small">
                            {item.phone}
                          </td>
                          <td className="text-truncate" style={{ maxWidth: "150px" }}>
                            {item.competition}
                          </td>
                          <td className="d-none d-lg-table-cell">
                            {getCategoryBadge(item.category)}
                          </td>
                          <td className="d-none d-lg-table-cell">
                            <span className="fw-medium small">
                              {formatDate(item.eventDate)}
                            </span>
                          </td>
                          <td>
                            {getStatusBadge(item.status, item.result)}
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
                  {currentParticipations?.map((item) => (
                    <div key={item.id} className="card mb-3">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-2">
                          <h6 className="fw-bold mb-1">{item.participantName}</h6>
                          {getStatusBadge(item.status, item.result)}
                        </div>
                        <p className="mb-1 text-muted small">{item.competition}</p>
                        <div className="mb-2">
                          {getCategoryBadge(item.category)}
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Contact:</span>
                          <span className="mobile-card-value">{item.phone}</span>
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Event Date:</span>
                          <span className="mobile-card-value">{formatDate(item.eventDate)}</span>
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Team Size:</span>
                          <span className="mobile-card-value">{item.teamSize} members</span>
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Amount:</span>
                          <span className="mobile-card-value fw-bold text-success">₹{item.amount}</span>
                        </div>
                        <div className="text-end mt-2">
                          <FaEye className="text-primary" size={18} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div
                className="d-flex text-muted justify-content-center align-items-center"
                style={{ height: "60vh" }}
              >
                No {tab === 0 ? "Upcoming Participations" : "Completed Participations"} found!
              </div>
            )}
          </div>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col className="d-flex justify-content-center">
          <Pagination
            totalRecords={totalRecords}
            defaultLimit={defaultLimit}
            handlePageChange={handlePageChange}
            currentPage={currentPage}
          />
        </Col>
      </Row>


    </Container>
  );
};

export default AllParticipated;