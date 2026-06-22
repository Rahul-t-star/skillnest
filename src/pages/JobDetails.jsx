import { useParams } from "react-router-dom";

function JobDetails() {
  const { id } = useParams();

  const job = {
    id,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹8 - ₹12 LPA",
    experience: "1 - 3 Years",
    type: "Full Time",
    skills: ["React", "JavaScript", "Tailwind CSS", "Git"],
    description:
      "We are looking for a passionate Frontend Developer who can build responsive and scalable web applications using React and modern technologies.",
  };

  const handleApply = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please Login First");
      return;
    }

    alert("Application Submitted Successfully 🚀");
  };

  return (
    <div className="bg-gray-100 min-h-screen pt-24 px-6">
      <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-4xl font-bold">
          {job.title}
        </h1>

        <p className="text-blue-600 text-xl mt-2 font-semibold">
          {job.company}
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div>📍 Location: {job.location}</div>
          <div>💰 Salary: {job.salary}</div>
          <div>🧑‍💻 Experience: {job.experience}</div>
          <div>🏢 Job Type: {job.type}</div>
        </div>

        <hr className="my-6" />

        <h2 className="text-2xl font-bold mb-3">
          Job Description
        </h2>

        <p className="text-gray-600 leading-7">
          {job.description}
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-3">
          Required Skills
        </h2>

        <div className="flex flex-wrap gap-3">
          {job.skills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-3">
          Responsibilities
        </h2>

        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          <li>Develop responsive web applications.</li>
          <li>Collaborate with UI/UX designers.</li>
          <li>Optimize performance and scalability.</li>
          <li>Write clean and maintainable code.</li>
        </ul>

        <div className="mt-10">
          <button
            onClick={handleApply}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
          >
            Apply Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default JobDetails;