import API from './api';

export const inquiryService = {
  // Send inquiry (public)
  sendInquiry: (data) => API.post('/inquiries', data),
  
  // Get all inquiries (admin)
  getInquiries: () => API.get('/inquiries/admin/inquiries'),
  
  // Update inquiry status (admin)
  updateInquiry: (id, data) => API.put(`/inquiries/admin/inquiries/${id}`, data)
};

export default inquiryService;