import React, { useState, useEffect } from 'react';
import { Table, Button, Badge, Card, Spinner, Modal, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import propertyService from '../../services/propertyService';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';

const PropertiesList = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await propertyService.getAdminProperties();
      setProperties(data);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (property) => {
    setPropertyToDelete(property);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await propertyService.deleteProperty(propertyToDelete.id);
      setProperties(properties.filter(p => p.id !== propertyToDelete.id));
      setShowDeleteModal(false);
      setPropertyToDelete(null);
      setSuccess('Property deleted successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Error deleting property:', err);
      setError('Failed to delete property');
    }
  };

  const formatPrice = (price) => {
    return propertyService.formatPrice(price);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading properties...</p>
      </div>
    );
  }

  return (
    <div className="properties-list">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Properties Management</h2>
        <Button as={Link} to="/admin/add-property" variant="primary">
          Add New Property
        </Button>
      </div>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

      <Card>
        <Card.Body>
          <Table responsive hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Type</th>
                <th>Price</th>
                <th>Location</th>
                <th>Status</th>
                <th>Inquiries</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td>{property.id}</td>
                  <td>{property.title}</td>
                  <td>
                    <Badge bg="info" className="text-capitalize">
                      {property.property_type}
                    </Badge>
                  </td>
                  <td>{formatPrice(property.price)}</td>
                  <td>{property.location}</td>
                  <td>
                    <Badge bg={property.status === 'Available' ? 'success' : 'secondary'}>
                      {property.status}
                    </Badge>
                  </td>
                  <td>
                    <Badge bg="warning" text="dark">
                      {property.inquiry_count || 0}
                    </Badge>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button
                        size="sm"
                        variant="outline-primary"
                        as={Link}
                        to={`/properties/${property.id}`}
                        target="_blank"
                      >
                        <FaEye />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-warning"
                        as={Link}
                        to={`/admin/properties/edit/${property.id}`}
                      >
                        <FaEdit />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDeleteClick(property)}
                      >
                        <FaTrash />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete the property "{propertyToDelete?.title}"?
          This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PropertiesList;