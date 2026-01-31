import React, { useState } from 'react';
import { Container, Form, Button, Card, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';

const AddProperty = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    property_type: 'house',
    price: '',
    location: '',
    description: '',
    bedrooms: '',
    bathrooms: '',
    size: '',
    features: '',
    status: 'Available'
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const propertyTypes = [
    { value: 'house', label: 'House' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'land', label: 'Land' },
    { value: 'commercial', label: 'Commercial' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Create FormData object
    const data = new FormData();
    
    // Append all form fields
    Object.keys(formData).forEach(key => {
      if (formData[key] !== '') {
        data.append(key, formData[key]);
      }
    });
    
    // Append images
    images.forEach(image => {
      data.append('images', image);
    });

    try {
      const response = await API.post('/properties', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setSuccess('Property added successfully!');
      
      // Reset form
      setFormData({
        title: '',
        property_type: 'house',
        price: '',
        location: '',
        description: '',
        bedrooms: '',
        bathrooms: '',
        size: '',
        features: '',
        status: 'Available'
      });
      setImages([]);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/admin/properties');
      }, 2000);
      
    } catch (err) {
      console.error('Error adding property:', err);
      setError(err.message || 'Error adding property. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          <Card className="shadow">
            <Card.Body>
              <Card.Title className="mb-4 text-center">
                <h3>Add New Property</h3>
                <p className="text-muted">Fill in the property details below</p>
              </Card.Title>

              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Property Title *</Form.Label>
                      <Form.Control
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        placeholder="Enter property title"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Property Type *</Form.Label>
                      <Form.Select
                        name="property_type"
                        value={formData.property_type}
                        onChange={handleChange}
                        required
                      >
                        {propertyTypes.map(type => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Price (MWK) *</Form.Label>
                      <Form.Control
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                        placeholder="Enter price"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Location *</Form.Label>
                      <Form.Control
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                        placeholder="Enter location"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Bedrooms</Form.Label>
                      <Form.Control
                        type="number"
                        name="bedrooms"
                        value={formData.bedrooms}
                        onChange={handleChange}
                        min="0"
                        placeholder="Number of bedrooms"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Bathrooms</Form.Label>
                      <Form.Control
                        type="number"
                        name="bathrooms"
                        value={formData.bathrooms}
                        onChange={handleChange}
                        min="0"
                        placeholder="Number of bathrooms"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Size (sqft)</Form.Label>
                      <Form.Control
                        type="text"
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        placeholder="Property size"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Description *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    placeholder="Enter detailed description of the property"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Features (comma separated)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="features"
                    value={formData.features}
                    onChange={handleChange}
                    placeholder="e.g., Garden, Pool, Security, Parking"
                  />
                  <Form.Text className="text-muted">
                    Separate features with commas
                  </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                    <option value="Rented">Rented</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Property Images *</Form.Label>
                  <Form.Control
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    required
                  />
                  <Form.Text className="text-muted">
                    Upload property images (Max 5 images). First image will be used as thumbnail.
                  </Form.Text>
                  {images.length > 0 && (
                    <div className="mt-2">
                      <small className="text-success">
                        Selected {images.length} file(s): {images.map(img => img.name).join(', ')}
                      </small>
                    </div>
                  )}
                </Form.Group>

                <div className="d-flex gap-3 justify-content-center">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={loading}
                    className="px-5"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Adding Property...
                      </>
                    ) : (
                      'Add Property'
                    )}
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => navigate('/admin/properties')}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
          
          <Card className="mt-4 shadow-sm">
            <Card.Body>
              <Card.Title>Tips for Adding Properties</Card.Title>
              <ul className="mb-0">
                <li>Use clear, high-quality images</li>
                <li>Write detailed descriptions with key features</li>
                <li>Include accurate pricing information</li>
                <li>Specify exact location details</li>
                <li>Update status when property is sold or rented</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddProperty;