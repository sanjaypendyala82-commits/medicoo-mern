import { useEffect, useState } from 'react';
import { dashboardService } from '../../services/endpoints';
import { Spinner, ErrorState } from '../../components/common/States';
import { FaInbox, FaUserCheck, FaGlobeAsia, FaUniversity, FaNewspaper, FaEnvelope } from 'react-icons/fa';

const CARDS = [
  { key: 'totalEnquiries', label: 'Total Enquiries', icon: FaInbox },
  { key: 'newEnquiries', label: 'New Enquiries', icon: FaInbox },
  { key: 'convertedEnquiries', label: 'Converted', icon: FaUserCheck },
  { key: 'countryCount', label: 'Countries', icon: FaGlobeAsia },
  { key: 'universityCount', label: 'Universities', icon: FaUniversity },
  { key: 'blogCount', label: 'Published Blogs', icon: FaNewspaper },
  { key: 'unreadMessages', label: 'Unread Messages', icon: FaEnvelope },
];

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [byCountry, setByCountry] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    Promise.all([dashboardService.summary(), dashboardService.byCountry()])
      .then(([s, c]) => {
        setSummary(s.data || {});
        setByCountry(c.data?.results || []);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, []);

  if (status === 'loading') return <Spinner className="py-32" />;
  if (status === 'error') return <ErrorState message="Could not load dashboard data. Check the API connection." />;

  const maxCount = Math.max(1, ...byCountry.map((c) => c.count));

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink mb-6">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {CARDS.map(({ key, label, icon: Icon }) => (
          <div key={key} className="rounded-2xl border border-line bg-white p-5">
            <div className="w-9 h-9 rounded-lg bg-gold-soft flex items-center justify-center text-oxblood mb-3">
              <Icon size={14} />
            </div>
            <p className="text-2xl font-semibold text-ink font-mono">{summary[key] ?? 0}</p>
            <p className="text-xs text-ink-soft mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-white p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-4">Enquiries by Country</h2>
        {byCountry.length === 0 ? (
          <p className="text-sm text-ink-soft">No enquiries with a country selected yet.</p>
        ) : (
          <div className="space-y-3">
            {byCountry.map((c) => (
              <div key={c.country} className="flex items-center gap-3">
                <span className="text-sm text-ink-soft w-28 shrink-0 truncate">{c.country}</span>
                <div className="flex-1 h-2.5 bg-paper rounded-full overflow-hidden">
                  <div
                    className="h-full bg-oxblood rounded-full"
                    style={{ width: `${(c.count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono text-ink w-8 text-right">{c.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
