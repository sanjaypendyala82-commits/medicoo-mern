import { useEffect, useState } from 'react';
import { Spinner, ErrorState, EmptyState } from '../../components/common/States';

/**
 * Generic list + create/edit/delete manager for simple CMS resources
 * (Testimonials, FAQs, Gallery, Categories, Tags). Each field is rendered
 * as a text/textarea input based on its `type`. For resources with rich
 * relationships (Countries, Universities, Blogs) a dedicated page is worth
 * building instead — this covers the straightforward ones without
 * duplicating the same table/modal boilerplate five times.
 */
export default function AdminResourceManager({ title, service, columns, fields, listKey = 'items', transformItem }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [editing, setEditing] = useState(null); // null = closed, {} = new, {...} = edit
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const load = () => {
    setStatus('loading');
    service.list({ limit: 100, all: true }).then((res) => {
      setItems(res.data[listKey] || res.data.items || []);
      setStatus('success');
    }).catch(() => setStatus('error'));
  };

  useEffect(load, []);

  const openNew = () => { setForm({}); setEditing({}); setError(null); };
  const openEdit = (item) => {
    const initialForm = transformItem ? transformItem(item) : item;
    setForm(initialForm);
    setEditing(item);
    setError(null);
  };
  const close = () => setEditing(null);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (editing?._id) {
        await service.update(editing._id, form);
      } else {
        await service.create(form);
      }
      close();
      load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item? This cannot be undone.')) return;
    await service.remove(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
        <button onClick={openNew} className="rounded-full bg-oxblood text-paper text-sm font-medium px-5 py-2.5 hover:bg-oxblood-dark transition-colors">
          + Add New
        </button>
      </div>

      {status === 'loading' && <Spinner className="py-20" />}
      {status === 'error' && <ErrorState onRetry={load} />}
      {status === 'success' && items.length === 0 && <EmptyState title={`No ${title.toLowerCase()} yet`} description="Add your first one to get started." />}

      {status === 'success' && items.length > 0 && (
        <div className="rounded-2xl border border-line bg-white overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs text-ink-soft uppercase tracking-wide">
                {columns.map((c) => <th key={c.key} className="px-4 py-3 font-medium">{c.label}</th>)}
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-b border-line last:border-0">
                  {columns.map((c) => (
                    <td key={c.key} className="px-4 py-3 text-ink-soft max-w-xs truncate">{c.render ? c.render(item) : item[c.key]}</td>
                  ))}
                  <td className="px-4 py-3 text-right space-x-3">
                    <button onClick={() => openEdit(item)} className="text-oxblood text-xs font-medium hover:underline">Edit</button>
                    <button onClick={() => handleDelete(item._id)} className="text-ink-soft text-xs font-medium hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing !== null && (
        <div className="fixed inset-0 bg-ink/40 flex items-center justify-center p-4 z-50" onClick={close}>
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 sm:p-8 w-full max-w-lg max-h-[85vh] overflow-y-auto space-y-4"
          >
            <h2 className="font-display text-xl font-semibold text-ink">{editing._id ? 'Edit' : 'Add'} {title.replace(/s$/, '')}</h2>

            {fields.map((f) => (
              <div key={f.name}>
                <label className="text-sm font-medium text-ink block mb-1.5">{f.label}</label>
                {f.type === 'textarea' ? (
                  <textarea
                    rows={3}
                    className="input"
                    value={form[f.name] || ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    required={f.required}
                  />
                ) : f.type === 'select' ? (
                  <select
                    className="input"
                    value={form[f.name] || ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    required={f.required}
                  >
                    <option value="">Select…</option>
                    {f.options.map((o) =>
                      typeof o === 'object' ? (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ) : (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      )
                    )}
                  </select>
                ) : (
                  <input
                    type={f.type || 'text'}
                    className="input"
                    value={form[f.name] || ''}
                    onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                    required={f.required}
                  />
                )}
              </div>
            ))}

            {error && <p className="text-sm text-oxblood">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="rounded-full bg-oxblood text-paper text-sm font-medium px-6 py-2.5 hover:bg-oxblood-dark transition-colors disabled:opacity-50">
                {saving ? 'Saving…' : 'Save'}
              </button>
              <button type="button" onClick={close} className="rounded-full border border-line text-sm font-medium px-6 py-2.5">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
