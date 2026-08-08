import { useEffect, useState } from 'react';
import { enquiryService } from '../../services/endpoints';
import { Spinner, ErrorState, EmptyState } from '../../components/common/States';

const STATUSES = ['New', 'Contacted', 'Follow-up', 'Qualified', 'Converted', 'Closed'];
const STATUS_COLOR = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-amber-100 text-amber-700',
  'Follow-up': 'bg-gold-soft text-oxblood',
  Qualified: 'bg-purple-100 text-purple-700',
  Converted: 'bg-green-100 text-green-700',
  Closed: 'bg-gray-100 text-gray-600',
};

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [meta, setMeta] = useState(null);
  const [status, setStatus] = useState('loading');
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const load = (query = q, statusF = statusFilter, pageNum = page) => {
    setStatus('loading');
    const params = { q: query, page: pageNum, limit: 15 };
    if (statusF) params.status = statusF;
    enquiryService
      .list(params)
      .then((res) => {
        setEnquiries(res.data.enquiries);
        setMeta(res.data.meta);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(() => load(), []);

  const handleStatusChange = async (id, newStatus) => {
    setEnquiries((prev) => prev.map((e) => (e._id === id ? { ...e, status: newStatus } : e)));
    try {
      await enquiryService.updateStatus(id, newStatus);
    } catch {
      load(); // revert to server state on failure
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h1 className="font-display text-2xl font-semibold text-ink">Enquiries</h1>
        {meta && <p className="text-sm text-ink-soft font-mono">{meta.total} total</p>}
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (setPage(1), load(q, statusFilter, 1))}
          className="input max-w-xs"
          placeholder="Search name, email, phone…"
        />
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); load(q, e.target.value, 1); }}
          className="input max-w-[180px]"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {status === 'loading' && <Spinner className="py-20" />}
      {status === 'error' && <ErrorState onRetry={() => load()} />}
      {status === 'success' && enquiries.length === 0 && <EmptyState title="No enquiries found" description="Try clearing your filters." />}

      {status === 'success' && enquiries.length > 0 && (
        <>
          <div className="rounded-2xl border border-line bg-white overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs text-ink-soft uppercase tracking-wide">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Country</th>
                  <th className="px-4 py-3 font-medium">Counsellor</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Received</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((e) => (
                  <tr key={e._id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 font-medium text-ink">{e.fullName}</td>
                    <td className="px-4 py-3 text-ink-soft">
                      <div>{e.email}</div>
                      <div className="text-xs">{e.phone}</div>
                    </td>
                    <td className="px-4 py-3 text-ink-soft">{e.country?.name || '—'}</td>
                    <td className="px-4 py-3 text-ink-soft">{e.assignedCounsellor?.name || 'Unassigned'}</td>
                    <td className="px-4 py-3">
                      <select
                        value={e.status}
                        onChange={(ev) => handleStatusChange(e._id, ev.target.value)}
                        className={`text-xs font-medium rounded-full px-3 py-1.5 border-0 ${STATUS_COLOR[e.status]}`}
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-ink-soft text-xs font-mono">
                      {new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              <button
                disabled={!meta.hasPrevPage}
                onClick={() => { const p = page - 1; setPage(p); load(q, statusFilter, p); }}
                className="px-4 py-2 rounded-full border border-line text-sm disabled:opacity-40"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-sm text-ink-soft font-mono">Page {meta.page} of {meta.totalPages}</span>
              <button
                disabled={!meta.hasNextPage}
                onClick={() => { const p = page + 1; setPage(p); load(q, statusFilter, p); }}
                className="px-4 py-2 rounded-full border border-line text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
