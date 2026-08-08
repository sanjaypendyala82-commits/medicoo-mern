import api from './api';

export const countryService = {
  list: (params) => api.get('/countries', { params }),
  getBySlug: (slug) => api.get(`/countries/${slug}`),
  create: (data) => api.post('/countries', data),
  update: (id, data) => api.put(`/countries/${id}`, data),
  remove: (id) => api.delete(`/countries/${id}`),
};

export const universityService = {
  list: (params) => api.get('/universities', { params }),
  getBySlug: (slug) => api.get(`/universities/${slug}`),
  create: (data) => api.post('/universities', data),
  update: (id, data) => api.put(`/universities/${id}`, data),
  remove: (id) => api.delete(`/universities/${id}`),
};

export const blogService = {
  list: (params) => api.get('/blogs', { params }),
  getBySlug: (slug) => api.get(`/blogs/${slug}`),
  create: (data) => api.post('/blogs', data),
  update: (id, data) => api.put(`/blogs/${id}`, data),
  updateStatus: (id, status) => api.patch(`/blogs/${id}/status`, { status }),
  remove: (id) => api.delete(`/blogs/${id}`),
};

export const enquiryService = {
  submit: (data) => api.post('/enquiries', data),
  list: (params) => api.get('/enquiries', { params }),
  getById: (id) => api.get(`/enquiries/${id}`),
  updateStatus: (id, status) => api.patch(`/enquiries/${id}/status`, { status }),
  assign: (id, counsellorId) => api.patch(`/enquiries/${id}/assign`, { counsellorId }),
  addNote: (id, text) => api.post(`/enquiries/${id}/notes`, { text }),
  remove: (id) => api.delete(`/enquiries/${id}`),
};

export const testimonialService = {
  list: (params) => api.get('/testimonials', { params }),
  create: (data) => api.post('/testimonials', data),
  update: (id, data) => api.put(`/testimonials/${id}`, data),
  remove: (id) => api.delete(`/testimonials/${id}`),
};

export const faqService = {
  list: (params) => api.get('/faqs', { params }),
  create: (data) => api.post('/faqs', data),
  update: (id, data) => api.put(`/faqs/${id}`, data),
  remove: (id) => api.delete(`/faqs/${id}`),
};

export const galleryService = {
  list: (params) => api.get('/gallery', { params }),
  create: (data) => api.post('/gallery', data),
  update: (id, data) => api.put(`/gallery/${id}`, data),
  remove: (id) => api.delete(`/gallery/${id}`),
};

export const contactService = {
  submit: (data) => api.post('/contact-messages', data),
  list: (params) => api.get('/contact-messages', { params }),
};

export const settingsService = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data),
};

export const dashboardService = {
  summary: () => api.get('/dashboard/summary'),
  byCountry: () => api.get('/dashboard/enquiries-by-country'),
  monthly: () => api.get('/dashboard/enquiries-monthly'),
};

export const authService = {
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  changePassword: (data) => api.patch('/auth/change-password', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
};

export const mediaService = {
  upload: (formData) =>
    api.post('/media/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  list: () => api.get('/media'),
  remove: (id) => api.delete(`/media/${id}`),
};
