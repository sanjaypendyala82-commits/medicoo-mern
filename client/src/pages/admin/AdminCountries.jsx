import AdminResourceManager from './AdminResourceManager';
import { countryService } from '../../services/endpoints';

// Covers the core editorial fields. Fee ranges, galleries, and nested FAQs
// are set via the API/seed data for now — worth a richer dedicated editor
// as a follow-up phase.
export default function AdminCountries() {
  return (
    <AdminResourceManager
      title="Countries"
      service={countryService}
      listKey="countries"
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'universityCount', label: 'Universities' },
        { key: 'isPublished', label: 'Published', render: (c) => (c.isPublished ? 'Yes' : 'No') },
      ]}
      fields={[
        { name: 'name', label: 'Country Name', required: true },
        { name: 'overview', label: 'Overview', type: 'textarea', required: true },
        { name: 'whyStudyHere', label: 'Why Study Here', type: 'textarea' },
        { name: 'eligibility', label: 'Eligibility', type: 'textarea' },
        { name: 'admissionProcess', label: 'Admission Process', type: 'textarea' },
        { name: 'hostelInfo', label: 'Hostel & Accommodation', type: 'textarea' },
        { name: 'visaInfo', label: 'Visa Information', type: 'textarea' },
        { name: 'fmgeNextInfo', label: 'FMGE / NExT Information', type: 'textarea' },
      ]}
    />
  );
}
