import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Carousel, Spinner, Badge, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import propertyService from '../../services/propertyService';
import InquiryModal from './InquiryModal';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaShareAlt } from 'react-icons/fa';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showInquiryModal, setShowInquiryModal] = useState(false);

  useEffect(() => {
    fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await propertyService.getProperty(id);
      setProperty(data);
    } catch (err) {
      console.error('Error fetching property details:', err);
      setError('Failed to load property details');
      navigate('/properties');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return propertyService.formatPrice(price);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.description?.substring(0, 200),
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading property details...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          {error}
          <Button variant="primary" className="ms-3" onClick={() => navigate('/properties')}>
            Back to Properties
          </Button>
        </Alert>
      </Container>
    );
  }

  if (!property) {
    return (
      <Container className="text-center py-5">
        <h3>Property not found</h3>
        <Button variant="primary" onClick={() => navigate('/properties')}>
          Back to Properties
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button variant="outline-secondary" onClick={() => navigate('/properties')} className="mb-4">
        ← Back to Properties
      </Button>

      <Row>
        <Col lg={8}>
          {/* Property Images Carousel */}
          <Card className="mb-4">
            {property.images && property.images.length > 0 ? (
              <Carousel>
                {property.images.map((image, index) => (
                  <Carousel.Item key={index}>
                    <img
                      className="d-block w-100"
                      src={`http://localhost:5000/uploads/${image.image_url}`}
                      alt={`${property.title} - ${index + 1}`}
                      style={{ height: '400px', objectFit: 'cover' }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>
            ) : (
              <img
                className="d-block w-100"
                src="https://via.placeholder.com/800x400?text=No+Images+Available"
                alt={property.title}
                style={{ height: '400px', objectFit: 'cover' }}
              />
            )}
          </Card>

          {/* Property Details */}
          <Card className="mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h2 className="mb-2">{property.title}</h2>
                  <div className="d-flex align-items-center text-muted mb-3">
                    <FaMapMarkerAlt className="me-2" />
                    <span>{property.location}</span>
                    <Badge bg="info" className="ms-3 text-capitalize">
                      {property.property_type}
                    </Badge>
                  </div>
                </div>
                <Button variant="outline-secondary" onClick={handleShare}>
                  <FaShareAlt /> Share
                </Button>
              </div>

              <div className="mb-4">
                <Row>
                  <Col md={4} className="text-center mb-3">
                    <div className="p-3 border rounded">
                      <FaBed size={24} className="text-primary mb-2" />
                      <h5>{property.bedrooms || 'N/A'}</h5>
                      <small className="text-muted">Bedrooms</small>
                    </div>
                  </Col>
                  <Col md={4} className="text-center mb-3">
                    <div className="p-3 border rounded">
                      <FaBath size={24} className="text-primary mb-2" />
                      <h5>{property.bathrooms || 'N/A'}</h5>
                      <small className="text-muted">Bathrooms</small>
                    </div>
                  </Col>
                  <Col md={4} className="text-center mb-3">
                    <div className="p-3 border rounded">
                      <FaRulerCombined size={24} className="text-primary mb-2" />
                      <h5>{property.size || 'N/A'}</h5>
                      <small className="text-muted">Square Feet</small>
                    </div>
                  </Col>
                </Row>
              </div>

              <div className="property-description">
                <h4 className="mb-3">Description</h4>
                <p style={{ whiteSpace: 'pre-line' }}>{property.description}</p>
              </div>

              {property.features && (
                <div className="mt-4">
                  <h5>Features & Amenities</h5>
                  <Row>
                    {property.features.split(',').map((feature, index) => (
                      <Col md={6} key={index}>
                        <div className="d-flex align-items-center mb-2">
                          <i className="fas fa-check text-success me-2"></i>
                          <span>{feature.trim()}</span>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Price Card */}
          <Card className="mb-4" style={{ top: '20px' }}>
            <Card.Body className="text-center">
              <h3 className="text-primary mb-3">{formatPrice(property.price)}</h3>
              <p className="text-muted mb-4">
                {property.status === 'Available' ? (
                  <Badge bg="success">Available</Badge>
                ) : (
                  <Badge bg="secondary">{property.status}</Badge>
                )}
              </p>
              
              <Button
                variant="primary"
                size="lg"
                className="w-100 mb-3"
                onClick={() => setShowInquiryModal(true)}
              >
                <i className="fas fa-envelope me-2"></i>
                Send Inquiry
              </Button>

              <Button
                variant="outline-primary"
                size="lg"
                className="w-100 mb-3"
                onClick={() => {
                  window.location.href = `tel:+265123456789`;
                }}
              >
                <i className="fas fa-phone me-2"></i>
                Call Now
              </Button>

              <div className="mt-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Property ID:</span>
                  <strong>{property.id}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Listed On:</span>
                  <strong>{new Date(property.created_at).toLocaleDateString()}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Updated:</span>
                  <strong>{new Date(property.updated_at).toLocaleDateString()}</strong>
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Contact Info */}
          <Card>
            <Card.Body>
              <h5 className="mb-3">Contact Agent</h5>
              <div className="text-center">
                <div className="mb-3">
                  <img
                    src="https://via.placeholder.com/80?text=Agent"
                    alt="Agent"
                    className="rounded-circle"
                    width="80"
                    height="80"
                  />
                </div>
                <h6>John Doe</h6>
                <p className="text-muted">Property Manager</p>
                <p>
                  <i className="fas fa-phone me-2"></i>
                  +265 123 456 789
                </p>
                <p>
                  <i className="fas fa-envelope me-2"></i>
                  john@mzuzuestate.com
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Inquiry Modal */}
      <InquiryModal
        show={showInquiryModal}
        onHide={() => setShowInquiryModal(false)}
        propertyId={property.id}
        propertyTitle={property.title}
      />
    </Container>
  );
};

export default PropertyDetail;