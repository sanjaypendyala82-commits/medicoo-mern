import AdminResourceManager from './AdminResourceManager';
import { galleryService } from '../../services/endpoints';

// Note: image.url is entered manually (paste a Cloudinary URL from the Media
// Library) for now. A dedicated upload widget belongs here as a next iteration —
// see mediaService.upload() in services/endpoints.js, already wired server-side.
export default function AdminGallery() {
  return (
    <AdminResourceManager
      title="Gallery"
      service={{
        ...galleryService,
        create: (data) => galleryService.create({ ...data, image: { url: data.imageUrl, alt: data.title } }),
        update: (id, data) => galleryService.update(id, { ...data, image: { url: data.imageUrl, alt: data.title } }),
      }}
      transformItem={(item) => ({
        ...item,
        imageUrl: item.image?.url || '',
      })}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
      ]}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'imageUrl', label: 'Image URL (from Media Library)', required: true },
        {
          name: 'category',
          label: 'Category',
          type: 'select',
          options: ['Campus', 'Event', 'Student Life', 'Office', 'Other'],
        },
      ]}
    />
  );
}
