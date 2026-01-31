import API from './api';

export const propertyService = {
  // Get all properties (public)
  getProperties: () => API.get('/properties'),
  
  // Get single property (public)
  getProperty: (id) => API.get(`/properties/${id}`),
  
  // Get all properties for admin
  getAdminProperties: () => API.get('/properties/admin/all'),
  
  // Add new property (admin)
  addProperty: (formData) => {
    return API.post('/properties', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  
  // Delete property (admin)
  deleteProperty: (id) => API.delete(`/properties/${id}`),
  
  // Format price for display
  formatPrice: (price) => {
    return new Intl.NumberFormat('en-MW', {
      style: 'currency',
      currency: 'MWK',
      minimumFractionDigits: 0
    }).format(price);
  }
};

export default propertyService;