import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Table,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import Pagination from "../../../helpers/Pagination";
import SubOwnerModal from "./modal/SubOwnerModal";

const SubOwner = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Static user data
  const UserData = [
    {
      _id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      countryCode: '+91',
      phoneNumber: '9876543210'
    },
    {
      _id: '2', 
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      countryCode: '+91',
      phoneNumber: '9876543211'
    },
    {
      _id: '3',
      name: 'Mike Johnson', 
      email: 'mike.johnson@example.com',
      countryCode: '+91',
      phoneNumber: '9876543212'
    },
    {
      _id: '4',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com', 
      countryCode: '+91',
      phoneNumber: '9876543213'
    },
    {
      _id: '5',
      name: 'David Brown',
      email: 'david.brown@example.com',
      countryCode: '+91', 
      phoneNumber: '9876543214'
    }
  ];
  
  const totalRecords = UserData.length;
  const getSubOwnerLoading = false;
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleEditUser = (item) => {
    setShowUserModal(true);
    setSelectedUser(item);
  };

  const handleRefreshData = () => {
    // Static data - no refresh needed
    console.log('Refresh clicked');
  };

  const handleModalClose = () => {
    setShowUserModal(false);
    setTimeout(() => {
      setSelectedUser(null);
    }, 200);
  };
  return (
    <Container fluid className="px-4">
      <Row className="mb-3">
        <Col
          md={12}
          className="d-flex justify-content-between align-items-center"
        >
          <div className="d-flex align-items-center gap-2">
            <h3 className="mb-0">Users</h3>
            <span className="badge bg-secondary">{totalRecords}</span>
            <button 
              className="btn btn-sm btn-outline-secondary ms-2"
              onClick={handleRefreshData}
              disabled={getSubOwnerLoading}
              style={{boxShadow:"none" }}
            >
              🔄 Refresh
            </button>
          </div>
          <button
              className="d-flex align-items-center position-relative p-0 border-0"
              style={{
                borderRadius: "20px 10px 10px 20px",
                background: "none",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onClick={() => setShowUserModal(true)}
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
                    backgroundColor: "#194DD5",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    fontSize: "20px",
                  }}
                >
                  +
                </div>
              </div>
              <div
                className="d-flex align-items-center text-white fw-medium"
                style={{
                  backgroundColor: "#194DD5",
                  padding: "0 16px",
                  height: "36px",
                  fontSize: "14px",
                  fontFamily: "Nunito, sans-serif",
                }}
              >
                Add User
              </div>
            </button>
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <div className="bg-white rounded shadow-sm p-3">
            {UserData?.length > 0 ? (
              <div className="custom-scroll-container">
                <Table responsive borderless size="sm" className="custom-table">
                  <thead>
                    <tr className="text-">
                      <th>Name</th>
                      <th>Email</th>
                      <th>Contact</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {UserData?.map((item, index) => (
                      <tr key={item._id || index} className="table-data border-bottom">
                        <td className="fw-medium">
                          <div className="d-flex align-items-center">
                            <div 
                              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                              style={{ width: '32px', height: '32px', fontSize: '12px' }}
                            >
                              {item?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            {item?.name || "N/A"}
                          </div>
                        </td>
                        <td className="text-muted">{item?.email || "N/A"}</td>
                        <td className="text-muted">
                          {item?.countryCode && item?.phoneNumber 
                            ? `${item.countryCode} ${item.phoneNumber}` 
                            : item?.phoneNumber || "-"
                          }
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <OverlayTrigger
                              placement="bottom"
                              overlay={<Tooltip>Edit User</Tooltip>}
                            >
                              <button
                                className="btn btn-sm btn-outline-primary border-0"
                                onClick={() => handleEditUser(item)}
                                style={{ padding: '4px 8px' }}
                              >
                                <FaEdit size={14} />
                              </button>
                            </OverlayTrigger>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            ) : (
              <div
                className="d-flex text-danger justify-content-center align-items-center"
                style={{ height: "60vh" }}
              >
                No User's were Found !
              </div>
            )}
          </div>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col className="d-flex justify-content-center">
          {totalRecords > 10 && (
            <Pagination
              totalRecords={totalRecords}
              defaultLimit={10}
              handlePageChange={handlePageChange}
              currentPage={currentPage}
            />
          )}
        </Col>
      </Row>

      {/* Modals */}
      <SubOwnerModal
        show={showUserModal}
        onHide={handleModalClose}
        userData={selectedUser}
      />
    </Container>
  );
};

export default SubOwner;
