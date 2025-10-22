import { useEffect, useState } from "react";
import { Row, Col, Container, Table, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdDateRange } from "react-icons/md";
// import { useDispatch, useSelector } from "react-redux";
import { AppBar, Tabs, Tab, Box } from "@mui/material";
// import { ButtonLoading, DataLoading } from "../../../helpers/loading/Loaders";
import { getOwnerFromSession } from "../../../helpers/api/apiCore";
import { FaEye, FaChartLine } from "react-icons/fa";
import {
  BsArrowUpRightCircleFill,
  BsFillArrowDownLeftCircleFill,
} from "react-icons/bs";
import { Link } from "react-router-dom";

const Payments = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [tab, setTab] = useState(0);

  const handleTabChange = (_, newValue) => {
    setTab(newValue);
    setCurrentPage(1);
  };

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

  // Static payment data
  const payments = [
    {
      _id: '1',
      userName: 'John Doe',
      contact: '+91 9876543210',
      date: '2024-01-15',
      time: '10:30 AM',
      paymentMethod: 'UPI',
      amount: 1500,
      status: 'completed',
      transactionId: 'TXN123456789'
    },
    {
      _id: '2', 
      userName: 'Jane Smith',
      contact: '+91 9876543211',
      date: '2024-01-14',
      time: '02:15 PM',
      paymentMethod: 'Credit Card',
      amount: 2500,
      status: 'completed',
      transactionId: 'TXN123456790'
    },
    {
      _id: '3',
      userName: 'Mike Johnson',
      contact: '+91 9876543212', 
      date: '2024-01-13',
      time: '11:45 AM',
      paymentMethod: 'Net Banking',
      amount: 800,
      status: 'refunded',
      transactionId: 'TXN123456791'
    },
    {
      _id: '4',
      userName: 'Sarah Wilson',
      contact: '+91 9876543213',
      date: '2024-01-12',
      time: '04:20 PM', 
      paymentMethod: 'UPI',
      amount: 3200,
      status: 'completed',
      transactionId: 'TXN123456792'
    },
    {
      _id: '5',
      userName: 'David Brown',
      contact: '+91 9876543214',
      date: '2024-01-11',
      time: '09:10 AM',
      paymentMethod: 'Debit Card', 
      amount: 1200,
      status: 'refunded',
      transactionId: 'TXN123456793'
    }
  ];
  
  // Filter payments based on tab
  const filteredPayments = tab === 0 
    ? payments.filter(p => p.status === 'completed')
    : payments.filter(p => p.status === 'refunded');
    
  const paymentDetails = {};

  const status = tab === 0 ? "" : "refunded";
  const sendDate = startDate && endDate;

  const ownerId = getOwnerFromSession()?._id;
  const [loadingPaymentId, setLoadingPaymentId] = useState(null);

  const handlePaymentDetails = async (id) => {
    setLoadingPaymentId(id);
    setLoadingPaymentId(null);
  };

  const summaryCards = [
    {
      title: "Today Collection",
      value: "₹8,200",
      percent: "+15%",
      icon: <BsArrowUpRightCircleFill />,
      color: "success",
      bigicon: <FaChartLine size={35} />,
    },
    {
      title: "Monthly Collection",
      value: "₹1,25,000",
      percent: "-3.5%",
      icon: <BsFillArrowDownLeftCircleFill />,
      color: "danger",
      bigicon: <FaChartLine size={35} />,
    },
    {
      title: "Refund Amount",
      value: "₹2,000",
      percent: "+15%",
      icon: <BsArrowUpRightCircleFill />,
      color: "success",
      bigicon: <FaChartLine size={35} />,
    },
  ];

  const totalRecords = filteredPayments.length;
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };


  return (
    <Container fluid className=" px-4">
      <h3 className="fw-bold">Payment</h3>
      <Row className="mb-4">
        {summaryCards.map((card, index) => (
          <Col key={index} md={4} className="mb-3">
            <Card className="shadow-sm border-0 rounded-4 h-100">
              <Card.Body className="d-flex justify-content-between">
                <div className="mt-2">
                  <div className="table-data">{card.title}</div>
                  <div className="card-value">{card.value}</div>
                  <div
                    className={`d-flex align-items-center gap-1 text-${card.color} fw-semibold`}
                  >
                    <span
                      style={{
                        display: "inline-block",
                      }}
                    >
                      {card.icon}
                    </span>
                    <span className="small">{card.percent}</span>
                  </div>
                </div>
                <div className=" mb-2 text-end">
                  <div className="mb-4 text-end text-dark">{card.bigicon}</div>
                  <Link to="#" className="dashboard-viewmore">
                    View Report
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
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
                  onChange={handleTabChange}
                  indicatorColor="primary"
                  textColor="primary"
                  variant="fullWidth"
                  sx={{
                    "& .MuiTab-root": {
                      fontSize: { xs: "13px", sm: "14px", lg: "15px" },
                      minWidth: { xs: "100px", sm: "120px" },
                    },
                  }}
                >
                  <Tab className="fw-medium table-data" label="Recent" />
                  <Tab className="fw-medium table-data" label="Refund" />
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
              {sendDate && (
                <i
                  className="bi bi-x-square-fill text-danger"
                  onClick={() => {
                    setStartDate(null, setEndDate(null));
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
              {tab === 0 ? "Recent" : "Refund"} Transactions
            </h6>

            {false ? (
              <div>Loading...</div>
            ) : (
              <>
                {filteredPayments?.length > 0 ? (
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
                          <tr>
                            <th>User Name</th>
                            <th>Contact</th>
                            <th>Date</th>
                            <th>Payment Method</th>
                            <th>Amount</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredPayments.map((payment, index) => (
                            <tr key={payment._id} className="table-data border-bottom">
                              <td className="fw-medium">
                                <div className="d-flex align-items-center">
                                  <div 
                                    className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                                    style={{ width: '32px', height: '32px', fontSize: '12px' }}
                                  >
                                    {payment.userName.charAt(0).toUpperCase()}
                                  </div>
                                  {payment.userName}
                                </div>
                              </td>
                              <td className="text-muted">{payment.contact}</td>
                              <td className="text-muted">
                                <div>{payment.date}</div>
                                <small className="text-muted">{payment.time}</small>
                              </td>
                              <td>
                                <span className={`badge ${
                                  payment.paymentMethod === 'UPI' ? 'bg-success' :
                                  payment.paymentMethod === 'Credit Card' ? 'bg-primary' :
                                  payment.paymentMethod === 'Debit Card' ? 'bg-info' :
                                  'bg-secondary'
                                }`}>
                                  {payment.paymentMethod}
                                </span>
                              </td>
                              <td className="fw-bold text-success">₹{payment.amount}</td>
                              <td>
                                <button
                                  className="btn btn-sm btn-outline-primary"
                                  onClick={() => handlePaymentDetails(payment._id)}
                                  disabled={loadingPaymentId === payment._id}
                                >
                                  <FaEye size={14} className="me-1" />
                                  {loadingPaymentId === payment._id ? 'Loading...' : 'View'}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </div>

                    {/* Mobile Card Layout */}
                    <div className="mobile-card-table d-block d-md-none">
                      {filteredPayments.map((payment) => (
                        <div key={payment._id} className="card">
                          <div className="card-body">
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">User:</span>
                              <span className="mobile-card-value">
                                {payment.userName}
                              </span>
                            </div>
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">
                                Contact:
                              </span>
                              <span className="mobile-card-value">
                                {payment.contact}
                              </span>
                            </div>
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">Date:</span>
                              <span className="mobile-card-value">
                                {payment.date}
                              </span>
                            </div>
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">Time:</span>
                              <span className="mobile-card-value">
                                {payment.time}
                              </span>
                            </div>
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">Method:</span>
                              <span className="mobile-card-value">
                                <span className={`badge ${
                                  payment.paymentMethod === 'UPI' ? 'bg-success' :
                                  payment.paymentMethod === 'Credit Card' ? 'bg-primary' :
                                  payment.paymentMethod === 'Debit Card' ? 'bg-info' :
                                  'bg-secondary'
                                }`}>
                                  {payment.paymentMethod}
                                </span>
                              </span>
                            </div>
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">Amount:</span>
                              <span className="mobile-card-value fw-bold text-success">
                                ₹{payment.amount}
                              </span>
                            </div>
                            <div className="mobile-card-item">
                              <span className="mobile-card-label">Action:</span>
                              <div className="mobile-card-value">
                                {loadingPaymentId === payment._id ? (
                                  <span>Loading...</span>
                                ) : (
                                  <FaEye
                                    className="text-primary"
                                    onClick={() =>
                                      handlePaymentDetails(payment._id)
                                    }
                                    size={18}
                                    style={{ cursor: "pointer" }}
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div
                    className="d-flex text-danger justify-content-center align-items-center"
                    style={{ height: "60vh" }}
                  >
                    No
                    <span className="px-1">
                      {tab === 0
                        ? "Recent Tansactions were Found !"
                        : "Tansactions were Found for Refund !"}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </Col>
      </Row>
      {/* <Row className="mt-3">
        <Col className="d-flex justify-content-center">
          <Pagination
            totalRecords={totalRecords}
            defaultLimit={10}
            handlePageChange={handlePageChange}
            currentPage={currentPage}
          />
        </Col>
      </Row>
      <PaymentDetailsModal
        show={showPaymentDetails}
        handleClose={() => setShowPaymentDetails(false)}
        paymentDetails={paymentDetails}
      /> */}
    </Container>
  );
};

export default Payments;
