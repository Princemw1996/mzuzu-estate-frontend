import React, { useState, useEffect } from 'react';
import { Table, Card, Badge, Button, Spinner, Modal, Form, Alert } from 'react-bootstrap';
import inquiryService from '../../services/inquiryService';
import { FaEye, FaCheck, FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';

const InquiriesList = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await inquiryService.getInquiries();
      setInquiries(data);
    } catch (err) {
      console.error('Error fetching inquiries:', err);
      setError('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (inquiryId, status) => {
    try {
      await inquiryService.updateInquiry(inquiryId, {
        status,
        remarks
      });
      fetchInquiries(); // Refresh list
      setShowDetailModal(false);
      setSuccess('Inquiry updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error updating inquiry:', err);
      setError('Failed to update inquiry');
    }
  };

  const handleViewDetails = (inquiry) => {
    setSelectedInquiry(inquiry);
    setRemarks(inquiry.remarks || '');
    setShowDetailModal(true);
  };

  const getStatusBadge = (status) => {
    const variants = {
      'new': 'warning',
      'contacted': 'info',
      'viewed': 'primary',
      'responded': 'success',
      'closed': 'secondary'
    };
    return variants[status] || 'secondary';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading inquiries...</p>
      </div>
    );
  }

  return (
    <div className="inquiries-list">
      <h2 className="mb-4">Property Inquiries</h2>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

      <Card>
        <Card.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Property</th>
                <th>Client Name</th>
                <th>Contact</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id}>
                  <td>{inquiry.id}</td>
                  <td>{inquiry.property_title || 'Property #' + inquiry.property_id}</td>
                  <td>{inquiry.client_name}</td>
                  <td>
                    <div>
                      <small><FaPhone /> {inquiry.client_phone}</small>
                      {inquiry.client_email && (
                        <div>
                          <small><FaEnvelope /> {inquiry.client_email}</small>
                        </div>
                      )}
                    </div>
                  </td>
                  <td>{formatDate(inquiry.created_at)}</td>
                  <td>
                    <Badge bg={getStatusBadge(inquiry.status)}>
                      {inquiry.status}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => handleViewDetails(inquiry)}
                      >
                        <FaEye /> View
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Inquiry Detail Modal */}
      <Modal show={showDetailModal} onHide={() => setShowDetailModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Inquiry Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInquiry && (
            <div>
              <h5>Property: {selectedInquiry.property_title || 'Property #' + selectedInquiry.property_id}</h5>
              <div className="row">
                <div className="col-md-6">
                  <p><strong>Client:</strong> {selectedInquiry.client_name}</p>
                  <p><strong>Phone:</strong> {selectedInquiry.client_phone}</p>
                  <p><strong>Email:</strong> {selectedInquiry.client_email || 'N/A'}</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Date:</strong> {formatDate(selectedInquiry.created_at)}</p>
                  <p>
                    <strong>Status:</strong>{' '}
                    <Badge bg={getStatusBadge(selectedInquiry.status)}>
                      {selectedInquiry.status}
                    </Badge>
                  </p>
                </div>
              </div>
              
              <div className="mb-3">
                <strong>Message:</strong>
                <div className="mt-2 p-3 bg-light rounded">{selectedInquiry.message}</div>
              </div>

              <Form.Group className="mb-3">
                <Form.Label>Remarks/Notes</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Add remarks or notes about this inquiry..."
                />
              </Form.Group>

              <div className="d-flex gap-2 mt-4 flex-wrap">
                <Button
                  variant="outline-success"
                  onClick={() => handleStatusUpdate(selectedInquiry.id, 'contacted')}
                >
                  <FaCheck /> Mark as Contacted
                </Button>
                <Button
                  variant="outline-info"
                  onClick={() => handleStatusUpdate(selectedInquiry.id, 'viewed')}
                >
                  Mark as Viewed
                </Button>
                <Button
                  variant="outline-primary"
                  onClick={() => handleStatusUpdate(selectedInquiry.id, 'responded')}
                >
                  Mark as Responded
                </Button>
                <Button
                  variant="outline-secondary"
                  onClick={() => handleStatusUpdate(selectedInquiry.id, 'closed')}
                >
                  <FaTimes /> Close Inquiry
                </Button>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default InquiriesList;