import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import { blogService } from '../services/endpoints';
import { Spinner, ErrorState } from '../components/common/States';

export default function BlogDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    window.scrollTo(0, 0);
    blogService.getBySlug(slug).then((res) => {
      setData(res.data);
      setStatus('success');
    }).catch(() => setStatus('error'));
  }, [slug]);

  useSeo({
    title: data?.blog?.seo?.title || data?.blog?.title,
    description: data?.blog?.seo?.description || data?.blog?.excerpt,
  });

  if (status === 'loading') return <Spinner className="py-32" />;
  if (status === 'error' || !data) return <ErrorState message="Article not found." />;

  const { blog, relatedBlogs } = data;

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {blog.category?.name && <p className="text-xs uppercase tracking-wide text-oxblood font-mono mb-3">{blog.category.name}</p>}
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">{blog.title}</h1>
      <div className="flex items-center gap-3 mt-4 text-sm text-ink-soft">
        {blog.author?.name && <span>By {blog.author.name}</span>}
        {blog.publishedAt && <span>· {new Date(blog.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>}
      </div>

      {blog.featuredImage?.url && (
        <img src={blog.featuredImage.url} alt={blog.featuredImage.alt || blog.title} className="w-full rounded-2xl mt-8 object-cover" />
      )}

      <div className="prose prose-sm sm:prose-base max-w-none mt-8 text-ink-soft leading-relaxed whitespace-pre-line">
        {blog.content}
      </div>

      {blog.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-8">
          {blog.tags.map((t) => (
            <span key={t._id} className="text-xs px-3 py-1 rounded-full bg-gold-soft text-ink-soft font-mono">#{t.name}</span>
          ))}
        </div>
      )}

      <div className="mt-10 rounded-2xl bg-oxblood text-paper p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="font-display text-lg">Thinking about MBBS abroad? Talk to a counsellor.</p>
        <Link to="/enquiry" className="inline-flex rounded-full bg-paper text-oxblood font-medium px-6 py-3 whitespace-nowrap hover:bg-gold-soft transition-colors">
          Start My Enquiry
        </Link>
      </div>

      {relatedBlogs?.length > 0 && (
        <div className="mt-14">
          <h2 className="font-display text-xl font-semibold text-ink mb-4">Related Articles</h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {relatedBlogs.map((b) => (
              <Link key={b._id} to={`/blogs/${b.slug}`} className="group">
                <div className="h-28 rounded-xl bg-gradient-to-br from-oxblood/10 to-gold/10 overflow-hidden">
                  {b.featuredImage?.url && <img src={b.featuredImage.url} alt="" className="w-full h-full object-cover" />}
                </div>
                <p className="text-sm font-medium text-ink mt-2 group-hover:text-oxblood transition-colors line-clamp-2">{b.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
