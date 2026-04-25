import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";
import User from "../models/User.js";
import { v2 as cloudinary } from "cloudinary";
import { getAuth } from "@clerk/express";

// Get user data
export const getUserData = async (req, res) => {
  const userId = req.auth.userId;
  try {
    // const user = await User.findById(userId);
    const user = await User.findOne({ clerkId: userId });
    if (!user) {
      return res.json({ success: false, message: "User Not Found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Apply for a job

// export const applyForJob = async (req, res) => {
//   const { jobId } = req.body;
//   // Use the clerk ID from the auth middleware
//   const clerkId = req.auth.userId;

//   try {
//     // 1. Convert Clerk ID to MongoDB Internal _id
//     const userData = await User.findOne({ clerkId });

//     if (!userData) {
//       return res.json({ success: false, message: "User not found" });
//     }

//     const mongoUserId = userData._id;

//     // 2. Check if already applied using the MongoDB _id
//     // findOne is more efficient than find().length for existence checks
//     const isAlreadyApplied = await JobApplication.findOne({
//       jobId,
//       userId: mongoUserId,
//     });

//     if (isAlreadyApplied) {
//       return res.json({ success: false, message: "Already Applied" });
//     }

//     // 3. Find the job to get the companyId
//     const jobData = await Job.findById(jobId);

//     if (!jobData) {
//       return res.json({ success: false, message: "Job Not Found" });
//     }

//     // 4. Create the application with the correct MongoDB _id
//     await JobApplication.create({
//       companyId: jobData.companyId,
//       userId: mongoUserId, // This fulfills the 'required' path in your schema
//       jobId,
//       date: Date.now(),
//     });

//     res.json({ success: true, message: "Applied Successfully" });
//   } catch (error) {
//     console.error("Application Error:", error);
//     res.json({ success: false, message: error.message });
//   }
// };

export const applyForJob = async (req, res) => {
  const { jobId } = req.body;
  const clerkId = req.auth.userId;

  try {
    const userData = await User.findOne({ clerkId });

    if (!userData) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    const mongoUserId = userData._id;

    // Check already applied
    const existingApplication = await JobApplication.findOne({
      jobId,
      userId: mongoUserId,
    });

    if (existingApplication) {
      return res.json({
        success: true,
        alreadyApplied: true,
        message: "Already Applied",
      });
    }

    // Find job
    const jobData = await Job.findById(jobId);

    if (!jobData) {
      return res.json({
        success: false,
        message: "Job Not Found",
      });
    }

    // Create application
    await JobApplication.create({
      companyId: jobData.companyId,
      userId: mongoUserId,
      jobId,
      date: Date.now(),
    });

    return res.json({
      success: true,
      alreadyApplied: false,
      message: "Applied Successfully",
    });
  } catch (error) {
    console.error("Application Error:", error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};
// Get user applied applications

export const getUserJobApplications = async (req, res) => {
  try {
    const clerkId = req.auth.userId;

    // 1. Convert Clerk ID to MongoDB Internal _id
    const userData = await User.findOne({ clerkId });

    if (!userData) {
      return res.json({ success: false, message: "User not found" });
    }

    const mongoUserId = userData._id;

    // 2. Find applications using the internal MongoDB _id
    const applications = await JobApplication.find({ userId: mongoUserId })
      .populate("companyId", "name email image")
      .populate("jobId", "title description location category level salary")
      .exec();

    // Note: .find() returns an empty array [] if nothing is found, not null.
    if (applications.length === 0) {
      return res.json({
        success: true, // Usually better to return true with an empty list
        applications: [],
        message: "No job applications found for this user.",
      });
    }

    return res.json({ success: true, applications });
  } catch (error) {
    console.error("Fetch Applications Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// update user profile (resume)

export const updateUserResume = async (req, res) => {
  try {
    const userId = req.auth.userId;
    const resumeFile = req.file;

    const userData = await User.findOne({ clerkId: userId });

    if (!userData) {
      return res.json({
        success: false,
        message: "User Not Found",
      });
    }

    if (!resumeFile) {
      return res.json({
        success: false,
        message: "No file uploaded",
      });
    }

    const resumeUpload = await cloudinary.uploader.upload(resumeFile.path, {
      resource_type: "raw",
      format: "pdf",
    });

    userData.resume = resumeUpload.secure_url;

    await userData.save();

    return res.json({
      success: true,
      message: "Resume Updated",
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};
