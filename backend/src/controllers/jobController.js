import Job, { JOB_STATUSES } from "../models/Job.js";
import asyncHandler from "../utils/asyncHandler.js";

const normalizePagination = (query) => {
  const page = Math.max(Number.parseInt(query.page || "1", 10), 1);
  const limit = Math.max(Number.parseInt(query.limit || "10", 10), 1);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

const buildJobFilters = (userId, query) => {
  const filters = { user: userId };

  if (query.status && JOB_STATUSES.includes(query.status)) {
    filters.status = query.status;
  }

  if (query.search) {
    filters.$or = [
      { company: { $regex: query.search, $options: "i" } },
      { role: { $regex: query.search, $options: "i" } },
      { notes: { $regex: query.search, $options: "i" } }
    ];
  }

  return filters;
};

export const getJobs = asyncHandler(async (req, res) => {
  const { page, limit, skip } = normalizePagination(req.query);
  const filters = buildJobFilters(req.user._id, req.query);

  const [jobs, totalJobs] = await Promise.all([
    Job.find(filters).sort({ dateApplied: -1, createdAt: -1 }).skip(skip).limit(limit),
    Job.countDocuments(filters)
  ]);

  res.status(200).json({
    success: true,
    jobs,
    pagination: {
      page,
      limit,
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit)
    }
  });
});

export const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, user: req.user._id });

  if (!job) {
    res.status(404);
    throw new Error("Job application not found");
  }

  res.status(200).json({
    success: true,
    job
  });
});

export const createJob = asyncHandler(async (req, res) => {
  const { company, role, status, dateApplied, notes } = req.body;

  if (!company || !role || !dateApplied) {
    res.status(400);
    throw new Error("Company, role, and date applied are required");
  }

  const job = await Job.create({
    user: req.user._id,
    company,
    role,
    status,
    dateApplied,
    notes
  });

  res.status(201).json({
    success: true,
    message: "Job application created successfully",
    job
  });
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, user: req.user._id });

  if (!job) {
    res.status(404);
    throw new Error("Job application not found");
  }

  const fields = ["company", "role", "status", "dateApplied", "notes"];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      job[field] = req.body[field];
    }
  });

  const updatedJob = await job.save();

  res.status(200).json({
    success: true,
    message: "Job application updated successfully",
    job: updatedJob
  });
});

export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, user: req.user._id });

  if (!job) {
    res.status(404);
    throw new Error("Job application not found");
  }

  await job.deleteOne();

  res.status(200).json({
    success: true,
    message: "Job application deleted successfully"
  });
});

export const getJobStats = asyncHandler(async (req, res) => {
  const stats = await Job.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 }
      }
    }
  ]);

  const summary = JOB_STATUSES.reduce(
    (accumulator, status) => {
      accumulator[status] = 0;
      return accumulator;
    },
    { total: 0 }
  );

  stats.forEach((entry) => {
    summary[entry._id] = entry.count;
    summary.total += entry.count;
  });

  res.status(200).json({
    success: true,
    stats: summary
  });
});

export const getTimeline = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ user: req.user._id })
    .sort({ dateApplied: -1, createdAt: -1 })
    .select("company role status dateApplied createdAt updatedAt");

  const timeline = jobs.map((job) => ({
    id: job._id,
    title: `${job.role} at ${job.company}`,
    status: job.status,
    dateApplied: job.dateApplied,
    createdAt: job.createdAt,
    updatedAt: job.updatedAt
  }));

  res.status(200).json({
    success: true,
    timeline
  });
});
