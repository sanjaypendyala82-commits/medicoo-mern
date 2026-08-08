import { useEffect, useState } from 'react';
import AdminResourceManager from './AdminResourceManager';
import { universityService, countryService } from '../../services/endpoints';

export default function AdminUniversities() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    countryService
      .list({ limit: 100, all: true })
      .then((res) => {
        setCountries(res.data.countries || []);
      })
      .catch(() => {});
  }, []);

  return (
    <AdminResourceManager
      title="Universities"
      service={universityService}
      transformItem={(item) => ({
        ...item,
        country: typeof item.country === 'object' ? item.country?._id || '' : item.country,
      })}
      listKey="universities"
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'country', label: 'Country', render: (u) => u.country?.name || '—' },
        { key: 'city', label: 'City' },
        { key: 'isPublished', label: 'Published', render: (u) => (u.isPublished ? 'Yes' : 'No') },
      ]}
      fields={[
        { name: 'name', label: 'University Name', required: true },
        {
          name: 'country',
          label: 'Country',
          type: 'select',
          required: true,
          options: countries.map((c) => ({ label: c.name, value: c._id })),
        },
        { name: 'city', label: 'City', required: true },
        { name: 'description', label: 'Description', type: 'textarea', required: true },
        { name: 'eligibility', label: 'Eligibility', type: 'textarea' },
        { name: 'admissionProcess', label: 'Admission Process', type: 'textarea' },
        { name: 'clinicalTrainingInfo', label: 'Clinical Training Info', type: 'textarea' },
      ]}
    />
  );
}

