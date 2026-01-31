import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import propertyService from '../../services/propertyService';
import { FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    property_type: '',
    minPrice: '',
    maxPrice: '',
    location: ''
  });

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    filterProperties();
  }, [filters, properties]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await propertyService.getProperties();
      setProperties(data);
      setFilteredProperties(data);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError('Failed to load properties. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filterProperties = () => {
    let filtered = [...properties];

    if (filters.property_type) {
      filtered = filtered.filter(p => p.property_type === filters.property_type);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(p => parseFloat(p.price) >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(p => parseFloat(p.price) <= parseFloat(filters.maxPrice));
    }

    if (filters.location) {
      filtered = filtered.filter(p =>
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    setFilteredProperties(filtered);
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const formatPrice = (price) => {
    return propertyService.formatPrice(price);
  };

  const getPropertyTypeBadge = (type) => {
    const colors = {
      house: 'success',
      apartment: 'primary',
      land: 'warning',
      commercial: 'info'
    };
    return colors[type] || 'secondary';
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading properties...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          {error}
          <Button variant="primary" className="ms-3" onClick={fetchProperties}>
            Retry
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">Find Your Dream Property</h1>
        <p className="lead">Browse through our exclusive collection of properties in Mzuzu</p>
      </div>

      {/* Filters */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Row>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Property Type</Form.Label>
                <Form.Select
                  name="property_type"
                  value={filters.property_type}
                  onChange={handleFilterChange}
                >
                  <option value="">All Types</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="land">Land</option>
                  <option value="commercial">Commercial</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Min Price (MWK)</Form.Label>
                <Form.Control
                  type="number"
                  name="minPrice"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Max Price (MWK)</Form.Label>
                <Form.Control
                  type="number"
                  name="maxPrice"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  placeholder="Enter location"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Properties Grid */}
      <Row>
        {filteredProperties.map((property) => (
          <Col key={property.id} lg={4} md={6} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={
                  property.thumbnail
                    ? `http://localhost:5000/uploads/${property.thumbnail}`
                    : 'https://via.placeholder.com/300x200?text=No+Image'
                }
                alt={property.title}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title>{property.title}</Card.Title>
                  <span className={`badge bg-${getPropertyTypeBadge(property.property_type)}`}>
                    {property.property_type}
                  </span>
                </div>
                <Card.Text className="text-muted mb-2">
                  <FaRulerCombined className="me-2" />
                  {property.size || 'N/A'} sqft
                </Card.Text>
                <Card.Text className="text-muted mb-2">
                  <FaBed className="me-2" />
                  {property.bedrooms || 'N/A'} beds
                  <FaBath className="ms-3 me-2" />
                  {property.bathrooms || 'N/A'} baths
                </Card.Text>
                <Card.Text>{property.description?.substring(0, 100)}...</Card.Text>
                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    <i className="fas fa-map-marker-alt me-1"></i>
                    {property.location}
                  </small>
                  <Button
                    as={Link}
                    to={`/properties/${property.id}`}
                    variant="primary"
                    size="sm"
                  >
                    View Details
                  </Button>
                </div>
              </Card.Body>
              <Card.Footer className="bg-white">
                <h5 className="text-primary mb-0">{formatPrice(property.price)}</h5>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredProperties.length === 0 && (
        <div className="text-center py-5">
          <h4>No properties found matching your criteria</h4>
          <Button
            variant="outline-primary"
            onClick={() => setFilters({
              property_type: '',
              minPrice: '',
              maxPrice: '',
              location: ''
            })}
            className="mt-3"
          >
            Clear Filters
          </Button>
        </div>
      )}
    </Container>
  );
};

export default Properties;