import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FaTachometerAlt, FaGlobeAsia, FaUniversity, FaNewspaper, FaInbox,
  FaQuoteRight, FaImages, FaQuestionCircle, FaSignOutAlt,
} from 'react-icons/fa';

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: FaTachometerAlt },
  { to: '/admin/enquiries', label: 'Enquiries', icon: FaInbox },
  { to: '/admin/countries', label: 'Countries', icon: FaGlobeAsia },
  { to: '/admin/universities', label: 'Universities', icon: FaUniversity },
  { to: '/admin/blogs', label: 'Blogs', icon: FaNewspaper },
  { to: '/admin/testimonials', label: 'Testimonials', icon: FaQuoteRight },
  { to: '/admin/gallery', label: 'Gallery', icon: FaImages },
  { to: '/admin/faqs', label: 'FAQs', icon: FaQuestionCircle },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-paper">
      <aside className="w-64 bg-ink text-paper flex flex-col shrink-0">
        <div className="px-6 py-6 border-b border-white/10">
          <p className="font-display text-lg">Sarathi Overseas</p>
          <p className="text-xs text-paper/50 mt-0.5">Admin CMS</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive ? 'bg-oxblood text-paper' : 'text-paper/70 hover:bg-white/5 hover:text-paper'
                }`
              }
            >
              <Icon size={14} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <div className="px-3 mb-2">
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-paper/50">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-paper/70 hover:bg-white/5 hover:text-paper transition-colors"
          >
            <FaSignOutAlt size={14} />
            Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="p-6 sm:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
