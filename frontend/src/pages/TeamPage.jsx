import { Link } from 'react-router-dom';
import { FaUserMd, FaCode, FaFlask } from 'react-icons/fa';
import PageSeo from '../components/PageSeo';
import { TEAM_MEMBERS, LAST_UPDATED, SITE_NAME } from '../utils/constants';

function TeamPage() {
  const icons = [FaFlask, FaCode, FaUserMd];

  return (
    <>
      <PageSeo pageKey="team" />
      <div className="py-12 sm:py-16">
        <div className="section-container">
          <header className="mb-12 text-center">
            <h1 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">Our Team</h1>
            <p className="mx-auto max-w-2xl text-gray-500">
              The people behind {SITE_NAME} — committed to responsible AI, accurate health
              education, and user privacy.
            </p>
            <p className="mt-2 text-sm text-gray-400">Last updated: {LAST_UPDATED}</p>
          </header>

          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => {
              const Icon = icons[index] || FaUserMd;
              return (
                <div key={member.name} className="card text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="mb-1 text-lg font-semibold text-gray-900">{member.name}</h2>
                  <p className="mb-3 text-sm font-medium text-primary-600">{member.role}</p>
                  <p className="text-sm leading-relaxed text-gray-500">{member.bio}</p>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-gray-100 bg-surface-50 p-6 text-center">
            <p className="mb-4 text-sm text-gray-600">
              Learn more about our founder and editorial standards on the{' '}
              <Link to="/author" className="font-medium text-primary-600 hover:underline">
                Author page
              </Link>
              , or explore our{' '}
              <Link to="/research" className="font-medium text-primary-600 hover:underline">
                research methodology
              </Link>
              .
            </p>
            <Link to="/contact" className="btn-primary text-sm">
              Contact the Team
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default TeamPage;
