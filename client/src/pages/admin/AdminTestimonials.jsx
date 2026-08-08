import AdminResourceManager from './AdminResourceManager';
import { testimonialService } from '../../services/endpoints';

export default function AdminTestimonials() {
  return (
    <AdminResourceManager
      title="Testimonials"
      service={testimonialService}
      columns={[
        { key: 'studentName', label: 'Student' },
        { key: 'rating', label: 'Rating' },
        { key: 'message', label: 'Message' },
      ]}
      fields={[
        { name: 'studentName', label: 'Student Name', required: true },
        { name: 'rating', label: 'Rating (1-5)', type: 'number' },
        { name: 'message', label: 'Testimonial', type: 'textarea', required: true },
      ]}
    />
  );
}
