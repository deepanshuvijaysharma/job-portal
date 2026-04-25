// import React, { useState } from "react";
// import Navbar from "../components/Navbar";
// import { assets, jobsApplied } from "../assets/assets";
// import moment from "moment";
// import Footer from "../components/Footer";
// import { useContext } from "react";
// import { AppContext } from "../context/AppContext";
// import { useAuth, useUser } from "@clerk/react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useEffect } from "react";
// const Applications = () => {
//   const { user } = useUser();
//   const { getToken } = useAuth();
//   const [isEdit, setIsEdit] = useState(false);
//   const [resume, setResume] = useState(null);
//   const {
//     backendUrl,
//     userData,
//     userApplications,
//     fetchUserData,
//     fetchUserApplications,
//   } = useContext(AppContext);
//   const updateResume = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("resume", resume);
//       const token = await getToken();
//       const { data } = await axios.post(
//         backendUrl + "/api/users/update-resume",
//         formData,
//         { headers: { Authorization: `Bearer ${token}` } },
//       );

//       if (data.success) {
//         toast.success(data.message);
//         await fetchUserData();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//     setIsEdit(false);
//     setResume(null);

//     useEffect(() => {
//       if (user) {
//         fetchUserApplications();
//       }
//     }, [user]);
//   };
//   return (
//     <>
//       <Navbar />
//       <div className="container px-4 min-h-[65h] 2xl:px-20 mx-auto my-10">
//         <h2 className="text-xl font-semibold">Your Resume</h2>
//         <div className="flex gap-2 mb-6 mt-3">
//           {isEdit || (userData && userData.resume === "") ? (
//             <>
//               <label className="flex items-center" htmlFor="resumeUpload">
//                 <p className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg mr-2">
//                   {resume ? resume.name : "Select Resume"}
//                 </p>
//                 <input
//                   id="resumeUpload"
//                   onChange={(e) => setResume(e.target.files[0])}
//                   accept="application/pdf"
//                   type="file"
//                   hidden
//                 />
//                 <img src={assets.profile_upload_icon} alt="" />
//               </label>
//               <button
//                 onClick={updateResume}
//                 className="bg-green-100 border border-green-400 rounded-lg px-4 py-2"
//               >
//                 Save
//               </button>
//             </>
//           ) : (
//             <div className="flex gap-2">
//               <a
//                 className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg"
//                 href={userData.resume}
//               >
//                 Resume
//               </a>
//               <button
//                 onClick={() => setIsEdit(true)}
//                 className="text-gray-500 border border-gray-300 rounded-lg px-4 py-2"
//               >
//                 Edit
//               </button>
//             </div>
//           )}
//         </div>
//         <h2 className="text-xl font-semibold mb-4">Job Applied</h2>
//         <table className="min-w-full bg-white border border-gray-300 rounded-lg">
//           <thead>
//             <tr>
//               <th className="py-3 px-4 border-b border-gray-300 text-left">
//                 Company
//               </th>
//               <th className="py-3 px-4 border-b border-gray-300 text-left">
//                 Job Title
//               </th>
//               <th className="py-3 px-4 border-b border-gray-300 text-left max-sm:hidden">
//                 Location
//               </th>
//               <th className="py-3 px-4 border-b border-gray-300 text-left">
//                 Date
//               </th>
//               <th className="py-3 px-4 border-b border-gray-300 text-left">
//                 Status
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {userApplications.map((job, index) =>
//               true ? (
//                 <tr key={index}>
//                   <td className="py-3 px-4 flex items-center gap-2 border-b border-gray-300">
//                     <img
//                       className="w-8 h-8 border-gray-300"
//                       src={job.companyId.image}
//                       alt=""
//                     />
//                     {job.companyId.name}
//                   </td>
//                   <td className="py-2 px-4 border-b border-gray-300">
//                     {job.jobId.title}
//                   </td>
//                   <td className="py-2 px-4 border-b max-sm:hidden border-gray-300">
//                     {job.jobId.location}
//                   </td>
//                   <td className="py-2 px-4 border-b max-sm:hidden border-gray-300">
//                     {moment(job.date).format("ll")}
//                   </td>
//                   <td className="py-2 px-4 border-b border-gray-300">
//                     <span
//                       className={`${job.status === "Accepted" ? "bg-green-100" : job.status === "Rejected" ? "bg-red-100" : "bg-blue-100"} px-4 py-1.5 rounded`}
//                     >
//                       {job.status}
//                     </span>
//                   </td>
//                 </tr>
//               ) : null,
//             )}
//           </tbody>
//         </table>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default Applications;

import React, { useState, useEffect, useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loading from "../components/Loading";
import { assets } from "../assets/assets";
import moment from "moment";
import { AppContext } from "../context/AppContext";
import { useAuth, useUser } from "@clerk/react";
import axios from "axios";
import { toast } from "react-toastify";

const Applications = () => {
  const { user } = useUser();
  const { getToken } = useAuth();

  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  const {
    backendUrl,
    userData,
    userApplications,
    fetchUserData,
    fetchUserApplications,
  } = useContext(AppContext);

  // Fetch applications with loading effect
  useEffect(() => {
    const loadData = async () => {
      if (user) {
        await fetchUserApplications();
      }
      setLoading(false);
    };

    loadData();
  }, [user]);

  // Update Resume
  const updateResume = async () => {
    try {
      const formData = new FormData();
      formData.append("resume", resume);

      const token = await getToken();

      const { data } = await axios.post(
        backendUrl + "/api/users/update-resume",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (data.success) {
        toast.success(data.message);
        await fetchUserData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }

    setIsEdit(false);
    setResume(null);
  };

  return (
    <>
      <Navbar />

      {loading ? (
        <Loading />
      ) : (
        <div className="container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10">
          {/* Resume Section */}
          <h2 className="text-xl font-semibold">Your Resume</h2>

          <div className="flex gap-2 mb-6 mt-3">
            {/* {isEdit || (userData && userData.resume === "") ? ( */}
            {isEdit || !userData?.resume ? (
              <>
                <label className="flex items-center" htmlFor="resumeUpload">
                  <p className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg mr-2">
                    {resume ? resume.name : "Select Resume"}
                  </p>

                  <input
                    id="resumeUpload"
                    type="file"
                    hidden
                    accept="application/pdf"
                    onChange={(e) => setResume(e.target.files[0])}
                  />

                  <img src={assets.profile_upload_icon} alt="" />
                </label>

                <button
                  onClick={updateResume}
                  className="bg-green-100 border border-green-400 rounded-lg px-4 py-2"
                >
                  Save
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <a
                  href={userData?.resume}
                  className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg"
                >
                  Resume
                </a>

                <button
                  onClick={() => setIsEdit(true)}
                  className="text-gray-500 border border-gray-300 rounded-lg px-4 py-2"
                >
                  Edit
                </button>
              </div>
            )}
          </div>

          {/* Applications Table */}
          <h2 className="text-xl font-semibold mb-4">Jobs Applied</h2>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 rounded-lg">
              <thead>
                <tr>
                  <th className="py-3 px-4 border-b border-gray-300 text-left">
                    Company
                  </th>
                  <th className="py-3 px-4 border-b border-gray-300 text-left">
                    Job Title
                  </th>
                  <th className="py-3 px-4 border-b border-gray-300 text-left max-sm:hidden">
                    Location
                  </th>
                  <th className="py-3 px-4 border-b border-gray-300 text-left">
                    Date
                  </th>
                  <th className="py-3 px-4 border-b border-gray-300 text-left">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {userApplications.length > 0 ? (
                  userApplications.map((job, index) => (
                    <tr key={index} className="border-b border-gray-300">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <img
                            className="w-8 h-8 rounded object-cover"
                            src={job.companyId.image}
                            alt=""
                          />
                          <span>{job.companyId.name}</span>
                        </div>
                      </td>

                      <td className="py-3 px-4">{job.jobId.title}</td>

                      <td className="py-3 px-4 max-sm:hidden">
                        {job.jobId.location}
                      </td>

                      <td className="py-3 px-4">
                        {moment(job.date).format("ll")}
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`px-4 py-1.5 rounded text-sm ${
                            job.status === "Accepted"
                              ? "bg-green-100 text-green-700"
                              : job.status === "Rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-500">
                      No applications found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Applications;
