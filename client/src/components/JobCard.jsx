import React from "react";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/apply-job/${job._id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="border p-6 shadow rounded-xl bg-white hover:shadow-lg transition duration-300">
      {/* Company Logo */}
      <div className="flex justify-between items-center">
        <img
          src={job.companyId.image}
          alt={job.companyId.name}
          className="h-12 object-contain"
        />
      </div>

      {/* Job Title */}
      <h4 className="font-semibold text-xl mt-3 line-clamp-1">{job.title}</h4>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs">
        <span className="bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full">
          {job.location}
        </span>
        <span className="bg-red-50 border border-red-200 px-4 py-1.5 rounded-full">
          {job.level}
        </span>
      </div>

      {/* Description */}
      <p
        className="text-gray-500 text-sm mt-4 line-clamp-3"
        dangerouslySetInnerHTML={{
          __html: job.description.slice(0, 150),
        }}
      ></p>

      {/* Buttons */}
      <div className="mt-5 flex flex-wrap gap-3 text-sm">
        <button
          onClick={handleNavigate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          Apply Now
        </button>

        <button
          onClick={handleNavigate}
          className="text-gray-600 border border-gray-400 hover:bg-gray-100 px-4 py-2 rounded-lg transition"
        >
          Learn More
        </button>
      </div>
    </div>
  );
};

export default JobCard;
