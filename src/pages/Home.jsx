import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
        
        <div className="flex-1">
          <h1 className="text-5xl font-bold leading-tight">
            Build Your Future With
            <span className="text-blue-600"> SkillNest</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Discover top job opportunities, build in-demand skills,
            and connect with leading companies. Your career journey
            starts here.
          </p>

          <div className="mt-8 flex gap-4">
            <Link to="/jobs">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                Explore Jobs
              </button>
            </Link>

            <Link to="/register">
              <button className="border px-6 py-3 rounded-lg">
                Get Started
              </button>
            </Link>
          </div>
        </div>

        <div className="flex-1 mt-10 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Career"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-xl">💼 Top Jobs</h3>
            <p className="text-gray-600 mt-3">
              Find opportunities from leading companies.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-xl">🚀 Career Growth</h3>
            <p className="text-gray-600 mt-3">
              Improve skills and grow professionally.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-xl">🌎 Trusted Platform</h3>
            <p className="text-gray-600 mt-3">
              Connect with recruiters and employers.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;