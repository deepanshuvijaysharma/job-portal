import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import Loading from "../components/Loading";

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext);
  const [applicants, setApplicants] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // FIX: click menu state

  // Fetch Applications
  const fetchCompnayJobApplications = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/company/applicants", {
        headers: { token: companyToken },
      });

      if (data.success) {
        setApplicants(data.applications.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Change Status
  const changeJobApplicationStatus = async (id, status) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/company/change-status",
        { id, status },
        { headers: { token: companyToken } },
      );

      if (data.success) {
        setOpenMenu(null);
        fetchCompnayJobApplications();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (companyToken) fetchCompnayJobApplications();
  }, [companyToken]);

  return applicants ? (
    applicants.length === 0 ? (
      <div className="flex items-center justify-center h-[70vh]">
        <p className="text-xl sm:text-2xl">No Applications Available</p>
      </div>
    ) : (
      <div className="container mx-auto p-3 sm:p-4 max-w-6xl">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[760px] bg-white border border-gray-300 text-xs sm:text-sm">
            <thead>
              <tr>
                <th className="py-3 px-3 border-b text-left">#</th>
                <th className="py-3 px-3 border-b text-left">User name</th>
                <th className="py-3 px-3 border-b text-left">Job Title</th>
                <th className="py-3 px-3 border-b text-left">Location</th>
                <th className="py-3 px-3 border-b text-left">Resume</th>
                <th className="py-3 px-3 border-b text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {applicants
                .filter((item) => item.jobId && item.userId)
                .map((applicant, index) => (
                  <tr key={index} className="text-gray-700">
                    <td className="py-3 px-3 border-b text-center">
                      {index + 1}
                    </td>

                    <td className="py-3 px-3 border-b">
                      <div className="flex items-center gap-2 min-w-[180px]">
                        <img
                          className="w-9 h-9 rounded-full object-cover"
                          src={applicant.userId.image}
                          alt=""
                        />
                        <span className="whitespace-nowrap">
                          {applicant.userId.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-3 border-b min-w-[160px]">
                      {applicant.jobId.title}
                    </td>

                    <td className="py-3 px-3 border-b min-w-[120px]">
                      {applicant.jobId.location}
                    </td>

                    <td className="py-3 px-3 border-b">
                      <a
                        href={applicant.userId.resume}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-blue-50 text-blue-500 px-3 py-2 rounded inline-flex gap-2 items-center whitespace-nowrap"
                      >
                        Resume
                        <img
                          src={assets.resume_download_icon}
                          alt=""
                          className="w-4 h-4"
                        />
                      </a>
                    </td>

                    <td className="py-3 px-3 border-b relative">
                      {applicant.status === "Pending" ? (
                        <>
                          {/* Mobile Buttons */}
                          <div className="flex flex-col gap-2 sm:hidden min-w-[90px]">
                            <button
                              onClick={() =>
                                changeJobApplicationStatus(
                                  applicant._id,
                                  "Accepted",
                                )
                              }
                              className="px-3 py-1 rounded bg-blue-100 text-blue-600 text-xs"
                            >
                              Accept
                            </button>

                            <button
                              onClick={() =>
                                changeJobApplicationStatus(
                                  applicant._id,
                                  "Rejected",
                                )
                              }
                              className="px-3 py-1 rounded bg-red-100 text-red-600 text-xs"
                            >
                              Reject
                            </button>
                          </div>

                          {/* Desktop Click Dropdown */}
                          <div className="hidden sm:block relative">
                            <button
                              onClick={() =>
                                setOpenMenu(
                                  openMenu === applicant._id
                                    ? null
                                    : applicant._id,
                                )
                              }
                              className="text-gray-500 text-xl px-2 cursor-pointer"
                            >
                              ...
                            </button>

                            {openMenu === applicant._id && (
                              <div className="absolute right-0 z-50 mt-2 w-32 bg-white border border-gray-200 rounded shadow-lg">
                                <button
                                  onClick={() =>
                                    changeJobApplicationStatus(
                                      applicant._id,
                                      "Accepted",
                                    )
                                  }
                                  className="block w-full text-left px-4 py-2 text-blue-500 hover:bg-gray-100"
                                >
                                  Accept
                                </button>

                                <button
                                  onClick={() =>
                                    changeJobApplicationStatus(
                                      applicant._id,
                                      "Rejected",
                                    )
                                  }
                                  className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </div>
                        </>
                      ) : (
                        <span className="whitespace-nowrap">
                          {applicant.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  ) : (
    <Loading />
  );
};

export default ViewApplications;
