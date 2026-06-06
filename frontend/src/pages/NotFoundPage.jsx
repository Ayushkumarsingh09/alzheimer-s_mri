import { Link } from 'react-router-dom';
import { FaHome, FaSearch } from 'react-icons/fa';
import PageSeo from '../components/PageSeo';

function NotFoundPage() {
  return (
    <>
      <PageSeo pageKey="notFound" />
      <div className="flex min-h-[60vh] items-center justify-center py-16">
        <div className="section-container text-center">
          <p className="mb-2 text-6xl font-bold text-primary-200">404</p>
          <h1 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">Page Not Found</h1>
          <p className="mx-auto mb-8 max-w-md text-gray-500">
            The page you are looking for does not exist or may have been moved. Try one of the
            links below.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-primary text-sm">
              <FaHome className="h-4 w-4" />
              Go Home
            </Link>
            <Link to="/analyze" className="btn-secondary text-sm">
              <FaSearch className="h-4 w-4" />
              Analyze MRI
            </Link>
            <Link to="/faq" className="btn-secondary text-sm">
              View FAQs
            </Link>
            <Link to="/contact" className="btn-secondary text-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;
