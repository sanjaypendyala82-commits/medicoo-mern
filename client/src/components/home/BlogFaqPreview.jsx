import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogService, faqService } from '../../services/endpoints';
import { FiPlus, FiMinus } from 'react-icons/fi';

export function BlogPreview() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    blogService.list({ limit: 3 }).then((res) => setBlogs(res.data.blogs || [])).catch(() => {});
  }, []);

  if (blogs.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-[#FFFFFF]">
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#E15B3F] font-mono">Knowledge Hub</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F3864] mt-1">Latest Guides & Updates</h2>
        </div>
        <Link to="/blogs" className="hidden sm:inline text-xs font-bold text-[#E15B3F] hover:underline">
          View All Knowledge Hub Articles →
        </Link>
      </div>
      <div className="grid sm:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <Link key={blog._id} to={`/blogs/${blog.slug}`} className="group bg-[#FFFFFF] rounded-3xl overflow-hidden border border-[#E5E9F0] shadow-sm hover:shadow-lg transition-all flex flex-col">
            <div className="h-44 relative overflow-hidden bg-[#1F3864]">
              {blog.featuredImage?.url && (
                <img src={blog.featuredImage.url} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              )}
              <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-[#E15B3F] text-white px-2.5 py-1 rounded-full shadow-md">
                MBBS Guidance
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="font-display font-bold text-[#1F3864] text-base group-hover:text-[#E15B3F] transition-colors leading-snug">
                  {blog.title}
                </h3>
                <p className="text-xs text-[#1F2937]/75 mt-2 line-clamp-2 leading-relaxed">{blog.excerpt}</p>
              </div>
              <span className="text-[11px] font-semibold text-[#E15B3F] inline-flex items-center gap-1 pt-2 border-t border-[#E5E9F0]">
                Read Guide →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FaqPreview() {
  const [faqs, setFaqs] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    faqService.list({ limit: 6, category: 'General' }).then((res) => setFaqs(res.data.items || res.data.faqs || [])).catch(() => {});
  }, []);

  if (faqs.length === 0) return null;

  return (
    <section className="bg-[#FFFFFF] border-y border-[#E5E9F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E15B3F] font-mono">FAQs</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F3864] mt-1">
            Common Questions Answered
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq._id || i}
                className={`border border-[#E5E9F0] rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? 'bg-[#F5F7FA]' : 'bg-[#FFFFFF]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4.5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-[#1F3864] text-sm">{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-[#E15B3F]/10 text-[#E15B3F] flex items-center justify-center shrink-0">
                    {isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs text-[#1F2937] leading-relaxed border-t border-[#E5E9F0]/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
