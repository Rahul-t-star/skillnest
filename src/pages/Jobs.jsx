import { Link } from "react-router-dom";

function Jobs() {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
      salary: "₹8 - ₹12 LPA",
      experience: "1-3 Years",
      type: "Full Time",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Amazon",
      location: "Hyderabad",
      salary: "₹10 - ₹15 LPA",
      experience: "2-4 Years",
      type: "Full Time",
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "Microsoft",
      location: "Pune",
      salary: "₹12 - ₹18 LPA",
      experience: "2-5 Years",
      type: "Hybrid",
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "Accenture",
      location: "Mumbai",
      salary: "₹6 - ₹10 LPA",
      experience: "0-2 Years",
      type: "Full Time",
    },
    {
      id: 5,
      title: "UI/UX Designer",
      company: "Adobe",
      location: "Noida",
      salary: "₹8 - ₹14 LPA",
      experience: "1-4 Years",
      type: "Remote",
    },
    {
      id: 6,
      title: "DevOps Engineer",
      company: "IBM",
      location: "Pune",
      salary: "₹10 - ₹16 LPA",
      experience: "2-5 Years",
      type: "Hybrid",
    },
    {
      id: 7,
      title: "Product Manager",
      company: "Flipkart",
      location: "Bangalore",
      salary: "₹18 - ₹30 LPA",
      experience: "3-6 Years",
      type: "Full Time",
    },
    {
      id: 8,
      title: "Business Analyst",
      company: "Deloitte",
      location: "Gurgaon",
      salary: "₹7 - ₹12 LPA",
      experience: "1-3 Years",
      type: "Full Time",
    },
    {
      id: 9,
      title: "Sales Executive",
      company: "HDFC Bank",
      location: "Bhopal",
      salary: "₹4 - ₹8 LPA",
      experience: "0-2 Years",
      type: "Full Time",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold">
            Explore Career Opportunities 🚀
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Find jobs from top companies across Technology,
            Data Science, Design, Sales and Management.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search jobs..."
            className="w-full border p-4 rounded-xl shadow-sm"
          />
        </div>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-3 gap-6">

          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-bold text-gray-800">
                {job.title}
              </h2>

              <p className="text-blue-600 font-semibold mt-2">
                {job.company}
              </p>

              <div className="mt-4 space-y-2 text-gray-600">
                <p>📍 {job.location}</p>
                <p>💰 {job.salary}</p>
                <p>🧑‍💻 {job.experience}</p>
                <p>🏢 {job.type}</p>
              </div>

              <div className="flex gap-3 mt-6">
                <Link to={`/jobs/${job.id}`}>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    View Details
                  </button>
                </Link>

                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                  Apply Now
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Jobs;