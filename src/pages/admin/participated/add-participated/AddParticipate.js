import React, { useState } from "react";
import { Button, Col, Container, Row, Form, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const AddParticipate = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    image: null,
    title: "",
    fees: "",
    win: "",
    description: "",
    location: "",
    date: "",
    time: "",
  });

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setFormData({
      image: null,
      title: "",
      fees: "",
      win: "",
      description: "",
      location: "",
      date: "",
      time: "",
    });
  };

  return (
    <Container fluid className="px-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold" style={{ fontFamily: "Poppins", color: "#374151" }}>
          Add Competition
        </h5>
        <Button
          variant="link"
          onClick={() => navigate("/admin/all-participated")}
          style={{ color: "#1F41BB", fontSize: "16px", fontWeight: "600" }}
        >
          <FaArrowLeft className="me-2" /> Back
        </Button>
      </div>

      <Row className="justify-content-center">
        <Col lg={12}>
          <div className="bg-white rounded shadow-sm p-4">
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Competition Image</Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  onChange={handleInputChange}
                  accept="image/*"
                  required
                  className="form-control py-2 mb-3"
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Enter competition title"
                      required
                      className="form-control py-2 mb-3"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Fees</Form.Label>
                    <Form.Control
                      type="number"
                      name="fees"
                      value={formData.fees}
                      onChange={handleInputChange}
                      placeholder="Enter fees amount"
                      required
                      className="form-control py-2 mb-3"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Win Prize</Form.Label>
                    <Form.Control
                      type="text"
                      name="win"
                      value={formData.win}
                      onChange={handleInputChange}
                      placeholder="Enter winning prize"
                      required
                      className="form-control py-2 mb-3"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Enter location"
                      required
                      className="form-control py-2 mb-3"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                      className="form-control py-2 mb-3"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Time</Form.Label>
                    <Form.Control
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                      className="form-control py-2 mb-3"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter competition description"
                  required
                  className="form-control py-2 mb-3"
                />
              </Form.Group>

              <div className="d-flex justify-content-end gap-3 mt-4">
                <Button
                  variant="secondary"
                  onClick={() => navigate("/admin/all-participated")}
                >
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Add Competition
                </Button>
              </div>
            </Form>
          </div>
        </Col>
      </Row>

      {/* Success Modal */}
      <Modal show={showModal} onHide={handleModalClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center">
            <div className="mb-3">
              <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '3rem' }}></i>
            </div>
            <h5>Competition Added Successfully!</h5>
            <p className="text-muted">The competition has been created successfully.</p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => {
            handleModalClose();
            navigate("/admin/all-participated");
          }}>
            View All Competitions
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AddParticipate;