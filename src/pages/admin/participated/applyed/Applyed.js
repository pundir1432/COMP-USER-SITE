import { useEffect, useState } from "react";
import {
  Row,
  Col,
  Container,
  Table,
  OverlayTrigger,
  Tooltip,
  Badge,
} from "react-bootstrap";
import DatePicker from "react-datepicker";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-datepicker/dist/react-datepicker.css";
import { MdDateRange } from "react-icons/md";
import { FaEye } from "react-icons/fa";
import { AppBar, Tabs, Tab, Box } from "@mui/material";

// import { useDispatch, useSelector } from "react-redux";
// import {
//   ButtonLoading,
//   DataLoading,
// } from "../../../../helpers/loading/Loaders";
// import { getOwnerFromSession } from "../../../../helpers/api/apiCore";
// import { formatDate, formatTime } from "../../../../helpers/Formatting";
// import {
//   getBookingByStatus,
//   getBookingDetailsById,
//   updateBookingStatus,
// } from "../../../../redux/thunks";
// import { resetBookingData } from "../../../../redux/admin/booking/slice";
import Pagination from "../../../../helpers/Pagination";
// import { format } from "date-fns";
const Applied = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [tab, setTab] = useState(0);

  // Static data for applied participants
  const appliedData = {
    pending: [
      {
        id: 1,
        participantName: "Amit Gupta",
        email: "amit.gupta@email.com",
        phone: "+91 9876543215",
        competition: "AI Robotics Challenge 2024",
        category: "IT Professional",
        appliedDate: "2024-03-16",
        eventDate: "2024-03-25",
        status: "Under Review",
        amount: 1500,
        teamSize: 3,
        reason: "Payment verification pending"
      },
      {
        id: 2,
        participantName: "Kavya Nair",
        email: "kavya.nair@email.com",
        phone: "+91 9876543216",
        competition: "College Innovation Fair",
        category: "College",
        appliedDate: "2024-03-17",
        eventDate: "2024-04-05",
        status: "Document Required",
        amount: 800,
        teamSize: 4,
        reason: "Student ID verification needed"
      }
    ],
    approved: [
      {
        id: 3,
        participantName: "Rohit Mehta",
        email: "rohit.mehta@email.com",
        phone: "+91 9876543217",
        competition: "Open Robotics Expo",
        category: "Open",
        appliedDate: "2024-03-10",
        eventDate: "2024-03-30",
        status: "Approved",
        amount: 500,
        teamSize: 2,
        approvedDate: "2024-03-12"
      }
    ],
    rejected: [
      {
        id: 4,
        participantName: "Neha Sharma",
        email: "neha.sharma@email.com",
        phone: "+91 9876543218",
        competition: "Drone Programming Contest",
        category: "IT Professional",
        appliedDate: "2024-03-08",
        eventDate: "2024-04-02",
        status: "Rejected",
        amount: 1200,
        teamSize: 2,
        rejectionReason: "Incomplete team registration"
      }
    ]
  };

  const statusList = ["pending", "approved", "rejected"];
  const currentApplications = appliedData[statusList[tab]];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Under Review':
        return <Badge bg="warning">Under Review</Badge>;
      case 'Document Required':
        return <Badge bg="info">Document Required</Badge>;
      case 'Approved':
        return <Badge bg="success">Approved</Badge>;
      case 'Rejected':
        return <Badge bg="danger">Rejected</Badge>;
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
  const handleViewDetails = (id) => {
    console.log('Viewing details for application:', id);
  };

  const handleApprove = (id) => {
    console.log('Approving application:', id);
  };

  const handleReject = (id) => {
    console.log('Rejecting application:', id);
  };

  // Date picker button
  const DateButton = ({ value, onClick }) => (
    <button
      onClick={onClick}
      style={{
        border: "none",
        backgroundColor: "white",
        padding: "8px 16px",
        cursor: "pointer",
        fontWeight: 600,
        color: "#495057",
      }}
    >
      {value || "Select Date"} <MdDateRange className="ms-2 mb-1" size={20} />
    </button>
  );
  const totalRecords = currentApplications.length;
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  return (
    <Container fluid className="px-4">
      <h3
        className="fw-bold text-dark mb-2"
        style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)" }}
      >
        Applied Participants
      </h3>
      {/* Tabs + Date filters */}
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
                      minWidth: { xs: "80px", sm: "100px" },
                      textTransform: "none",
                    },
                  }}
                >
                  <Tab className="fw-medium table-data" label="Pending" />
                  <Tab className="fw-medium table-data" label="Approved" />
                  <Tab className="fw-medium table-data" label="Rejected" />
                </Tabs>
              </AppBar>
            </Box>

            <div className="d-flex align-items-center gap-2">
              <div className="d-flex align-items-center gap-1">
                <span className="fw-semibold small">From</span>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => {
                    setStartDate(date);
                    if (!date) setEndDate(null);
                  }}
                  selectsStart
                  startDate={startDate}
                  endDate={endDate}
                  customInput={<DateButton />}
                />
              </div>
              <div className="d-flex align-items-center gap-1">
                <span className="fw-semibold small">To</span>
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  selectsEnd
                  startDate={startDate}
                  endDate={endDate}
                  minDate={startDate}
                  customInput={<DateButton />}
                />
              </div>
              {(startDate || endDate) && (
                <i
                  className="bi bi-x-square-fill text-danger"
                  onClick={() => {
                    setStartDate(null);
                    setEndDate(null);
                  }}
                  style={{ cursor: "pointer" }}
                ></i>
              )}
            </div>
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <div className="bg-white rounded shadow-sm p-3">
            <h6 className="mb-3 tabel-title">
              {
                [
                  "Pending Applications",
                  "Approved Applications",
                  "Rejected Applications",
                ][tab]
              }
            </h6>

            {currentApplications.length > 0 ? (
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
                        <th className="d-none d-lg-table-cell">Participant</th>
                        <th className="d-lg-none">Name</th>
                        <th className="d-none d-md-table-cell">Contact</th>
                        <th>Competition</th>
                        <th className="d-none d-lg-table-cell">Category</th>
                        <th className="d-none d-lg-table-cell">Applied Date</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentApplications?.map((item) => (
                        <tr
                          key={item.id}
                          className="table-data border-bottom align-middle text-center"
                        >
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
                              {formatDate(item.appliedDate)}
                            </span>
                          </td>
                          <td>
                            {getStatusBadge(item.status)}
                          </td>
                          <td style={{ cursor: "pointer" }}>
                            <div className="d-flex justify-content-center gap-1">
                              {tab === 0 && (
                                <>
                                  <button 
                                    className="btn btn-success btn-sm me-1"
                                    onClick={() => handleApprove(item.id)}
                                    title="Approve"
                                  >
                                    ✓
                                  </button>
                                  <button 
                                    className="btn btn-danger btn-sm me-1"
                                    onClick={() => handleReject(item.id)}
                                    title="Reject"
                                  >
                                    ✗
                                  </button>
                                </>
                              )}
                              <FaEye
                                onClick={() => handleViewDetails(item.id)}
                                className="text-primary"
                                style={{ cursor: "pointer" }}
                                size={16}
                                title="View Details"
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>

                {/* Mobile Card Layout */}
                <div className="mobile-card-table d-block d-md-none">
                  {currentApplications?.map((item) => (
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
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Contact:</span>
                          <span className="mobile-card-value">{item.phone}</span>
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Applied Date:</span>
                          <span className="mobile-card-value">{formatDate(item.appliedDate)}</span>
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Team Size:</span>
                          <span className="mobile-card-value">{item.teamSize} members</span>
                        </div>
                        <div className="mobile-card-item">
                          <span className="mobile-card-label">Amount:</span>
                          <span className="mobile-card-value fw-bold text-success">₹{item.amount}</span>
                        </div>
                        {item.reason && (
                          <div className="mobile-card-item">
                            <span className="mobile-card-label">Reason:</span>
                            <span className="mobile-card-value text-warning">{item.reason}</span>
                          </div>
                        )}
                        <div className="d-flex justify-content-end gap-2 mt-2">
                          {tab === 0 && (
                            <>
                              <button className="btn btn-success btn-sm" onClick={() => handleApprove(item.id)}>Approve</button>
                              <button className="btn btn-danger btn-sm" onClick={() => handleReject(item.id)}>Reject</button>
                            </>
                          )}
                          <FaEye className="text-primary" size={18} onClick={() => handleViewDetails(item.id)} />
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
                No{" "}
                {
                  [
                    "Pending Applications",
                    "Approved Applications",
                    "Rejected Applications",
                  ][tab]
                }{" "}
                found!
              </div>
            )}
          </div>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col className="d-flex justify-content-center">
          <Pagination
            totalRecords={totalRecords}
            defaultLimit={10}
            handlePageChange={handlePageChange}
            currentPage={currentPage}
          />
        </Col>
      </Row>

    </Container>
  );
};

export default Applied;
