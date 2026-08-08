import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Public layout + pages
import PublicLayout from './components/layout/PublicLayout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Countries from './pages/Countries';
import CountryDetail from './pages/CountryDetail';
import Universities from './pages/Universities';
import UniversityDetail from './pages/UniversityDetail';
import ExamDetail from './pages/ExamDetail';
import AdmissionProcess from './pages/AdmissionProcess';
import Blogs from './pages/Blogs';
import BlogDetail from './pages/BlogDetail';
import Testimonials from './pages/Testimonials';
import Gallery from './pages/Gallery';
import Faqs from './pages/Faqs';
import Contact from './pages/Contact';
import Enquiry from './pages/Enquiry';
import StaticPage from './pages/StaticPage';
import NotFound from './pages/NotFound';

// Admin
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEnquiries from './pages/admin/AdminEnquiries';
import AdminCountries from './pages/admin/AdminCountries';
import AdminUniversities from './pages/admin/AdminUniversities';
import AdminBlogs from './pages/admin/AdminBlogs';
import AdminTestimonials from './pages/admin/AdminTestimonials';
import AdminGallery from './pages/admin/AdminGallery';
import AdminFaqs from './pages/admin/AdminFaqs';

const STATIC_ROUTES = [
  '/eligibility', '/fees', '/visa-guidance',
  '/privacy-policy', '/terms', '/disclaimer',
];

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/countries/:slug" element={<CountryDetail />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/universities/:slug" element={<UniversityDetail />} />
          <Route path="/exams/:type" element={<ExamDetail />} />
          <Route path="/fmge" element={<ExamDetail />} />
          <Route path="/next" element={<ExamDetail />} />
          <Route path="/nmat" element={<ExamDetail />} />
          <Route path="/admission-process" element={<AdmissionProcess />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetail />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/enquiry" element={<Enquiry />} />
          {STATIC_ROUTES.map((path) => (
            <Route key={path} path={path} element={<StaticPage />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route
            path="countries"
            element={
              <ProtectedRoute roles={['Super Admin', 'Admin', 'Editor']}>
                <AdminCountries />
              </ProtectedRoute>
            }
          />
          <Route
            path="universities"
            element={
              <ProtectedRoute roles={['Super Admin', 'Admin', 'Editor']}>
                <AdminUniversities />
              </ProtectedRoute>
            }
          />
          <Route
            path="blogs"
            element={
              <ProtectedRoute roles={['Super Admin', 'Admin', 'Editor']}>
                <AdminBlogs />
              </ProtectedRoute>
            }
          />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="faqs" element={<AdminFaqs />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
