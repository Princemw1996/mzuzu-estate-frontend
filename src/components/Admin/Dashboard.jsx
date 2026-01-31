import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Spinner, Badge } from 'react-bootstrap';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import propertyService from '../../services/propertyService';
import inquiryService from '../../services/inquiryService';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProperties: 0,
    availableProperties: 0,
    totalInquiries: 0,
    newInquiries: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch properties
      const properties = await propertyService.getAdminProperties();
      const totalProperties = properties.length;
      const availableProperties = properties.filter(p => p.status === 'Available').length;

      // Fetch inquiries
      const inquiries = await inquiryService.getInquiries();
      const totalInquiries = inquiries.length;
      const newInquiries = inquiries.filter(i => i.status === 'new').length;

      setStats({
        totalProperties,
        availableProperties,
        totalInquiries,
        newInquiries
      });

      // Get recent inquiries
      setRecentInquiries(inquiries.slice(0, 5));
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
        <button className="btn btn-sm btn-primary ms-3" onClick={fetchDashboardData}>
          Retry
        </button>
      </div>
    );
  }

  const chartData = [
    { name: 'Properties', total: stats.totalProperties, available: stats.availableProperties },
    { name: 'Inquiries', total: stats.totalInquiries, new: stats.newInquiries }
  ];

  return (
    <div className="dashboard">
      <h2 className="mb-4">Dashboard Overview</h2>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col md={3} sm={6}>
          <Card className="mb-3">
            <Card.Body className="text-center">
              <h1 className="display-4 text-primary">{stats.totalProperties}</h1>
              <p className="text-muted">Total Properties</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="mb-3">
            <Card.Body className="text-center">
              <h1 className="display-4 text-success">{stats.availableProperties}</h1>
              <p className="text-muted">Available Properties</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="mb-3">
            <Card.Body className="text-center">
              <h1 className="display-4 text-warning">{stats.totalInquiries}</h1>
              <p className="text-muted">Total Inquiries</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="mb-3">
            <Card.Body className="text-center">
              <h1 className="display-4 text-danger">{stats.newInquiries}</h1>
              <p className="text-muted">New Inquiries</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Chart */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Properties & Inquiries Overview</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="total" fill="#3f51b5" name="Total" />
                  <Bar dataKey="available" fill="#4caf50" name="Available Properties" />
                  <Bar dataKey="new" fill="#f44336" name="New Inquiries" />
                </BarChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Inquiries Table */}
      <Row>
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Recent Inquiries</Card.Title>
              <Table striped hover responsive>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Client Name</th>
                    <th>Phone</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInquiries.map((inquiry) => (
                    <tr key={inquiry.id}>
                      <td>{inquiry.property_title || 'N/A'}</td>
                      <td>{inquiry.client_name}</td>
                      <td>{inquiry.client_phone}</td>
                      <td>{new Date(inquiry.created_at).toLocaleDateString()}</td>
                      <td>
                        <Badge bg={inquiry.status === 'new' ? 'warning' : 'success'}>
                          {inquiry.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;