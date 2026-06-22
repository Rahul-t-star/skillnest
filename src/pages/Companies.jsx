function Companies() {
  const companies = [
    {
      id: 1,
      name: "Google",
      location: "California, USA",
      openings: 25,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
    },
    {
      id: 2,
      name: "Microsoft",
      location: "Washington, USA",
      openings: 18,
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg",
    },
    {
      id: 3,
      name: "Amazon",
      location: "Seattle, USA",
      openings: 30,
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968870.png",
    },
    {
      id: 4,
      name: "Infosys",
      location: "Bangalore, India",
      openings: 15,
      logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",
    },
    {
      id: 5,
      name: "TCS",
      location: "Mumbai, India",
      openings: 20,
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg",
    },
    {
      id: 6,
      name: "Wipro",
      location: "Bangalore, India",
      openings: 12,
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pt-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-3">
          Top Companies
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Explore companies hiring through SkillNest
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          {companies.map((company) => (
            <div
              key={company.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="w-16 h-16 object-contain mb-4"
              />

              <h2 className="text-2xl font-bold">
                {company.name}
              </h2>

              <p className="text-gray-500 mt-2">
                📍 {company.location}
              </p>

              <p className="text-blue-600 font-semibold mt-2">
                {company.openings} Open Positions
              </p>

              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                View Jobs
              </button>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default Companies;