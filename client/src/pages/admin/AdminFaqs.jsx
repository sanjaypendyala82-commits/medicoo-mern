import AdminResourceManager from './AdminResourceManager';
import { faqService } from '../../services/endpoints';

export default function AdminFaqs() {
  return (
    <AdminResourceManager
      title="FAQs"
      service={faqService}
      columns={[
        { key: 'question', label: 'Question' },
        { key: 'category', label: 'Category' },
      ]}
      fields={[
        { name: 'question', label: 'Question', required: true },
        { name: 'answer', label: 'Answer', type: 'textarea', required: true },
        {
          name: 'category',
          label: 'Category',
          type: 'select',
          options: ['General', 'Admission', 'Fees', 'Visa', 'FMGE', 'NExT', 'Hostel', 'Eligibility'],
        },
      ]}
    />
  );
}
