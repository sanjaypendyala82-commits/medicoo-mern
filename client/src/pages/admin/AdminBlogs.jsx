import AdminResourceManager from './AdminResourceManager';
import { blogService } from '../../services/endpoints';

// Covers core editorial fields. Category/tag pickers and a rich-text editor
// are the natural next iteration — for now content is authored as plain
// text/markdown, which BlogDetail already renders with whitespace preserved.
export default function AdminBlogs() {
  return (
    <AdminResourceManager
      title="Blogs"
      service={{
        ...blogService,
        create: (data) => blogService.create({ ...data, featuredImage: { url: data.featuredImageUrl } }),
        update: (id, data) => blogService.update(id, { ...data, featuredImage: { url: data.featuredImageUrl } }),
      }}
      transformItem={(item) => ({
        ...item,
        featuredImageUrl: item.featuredImage?.url || '',
      })}
      listKey="blogs"
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'status', label: 'Status' },
        { key: 'views', label: 'Views' },
      ]}
      fields={[
        { name: 'title', label: 'Title', required: true },
        { name: 'excerpt', label: 'Excerpt (max 300 chars)', type: 'textarea', required: true },
        { name: 'content', label: 'Content', type: 'textarea', required: true },
        { name: 'featuredImageUrl', label: 'Featured Image URL (from Media Library)', required: true },
        { name: 'status', label: 'Status', type: 'select', options: ['draft', 'published'] },
      ]}
    />
  );
}
