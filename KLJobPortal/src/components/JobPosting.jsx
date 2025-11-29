import React, { useState, useEffect } from "react";
import "../css/JobPosting.css";
import { BASEURL, callApi } from "../api";

const JobPosting = () => {
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [jobList, setJobList] = useState([]);
  const [formData, setFormData] = useState({
    id: null,
    title: "",
    company: "",
    location: "",
    jobtype: "",
    salary: "",
    description: "",
  });
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    callApi("GET", BASEURL + "jobs/read", "", (response) => {
      if (response.includes("404::")) {
        alert(response.split("::")[1]);
        return;
      }
      setJobList(JSON.parse(response));
    });
  };

  const handleInputChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const saveJob = () => {
    const url = isEditMode ? "jobs/update" : "jobs/create";

    console.log("Payload being sent:", formData); // Debug log

    callApi("POST", BASEURL + url, JSON.stringify(formData), (response) => {
      alert(response.split("::")[1]);
      setPopupOpen(false);
      resetForm();
      fetchJobs();
    });
  };

  const deleteJob = (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      callApi("DELETE", BASEURL + `jobs/delete/${id}`, "", (response) => {
        alert(response.split("::")[1]);
        fetchJobs();
      });
    }
  };

  const editJob = (job) => {
    // Explicitly assign id to avoid null during update
    setFormData({
      id: job.id || null,
      title: job.title,
      company: job.company,
      location: job.location,
      jobtype: job.jobtype,
      salary: job.salary,
      description: job.description,
    });
    setIsEditMode(true);
    setPopupOpen(true);
  };

  const resetForm = () => {
    setFormData({
      id: null,
      title: "",
      company: "",
      location: "",
      jobtype: "",
      salary: "",
      description: "",
    });
    setIsEditMode(false);
  };

  return (
    <div className="job-posting-container">
      <div className="header">
        <h2>All Jobs</h2>
      </div>
      <div className="content">
        {jobList.map((data, index) => (
          <div key={index} className="result">
            <div className="div1">
              <label>{data.title}</label>
              <span>{data.salary}</span>
              <img src="images/delete.png" alt="Delete" onClick={() => deleteJob(data.id)} />
              <img src="images/edit.png" alt="Edit" onClick={() => editJob(data)} />
            </div>
            <div className="div2">
              {data.company} | {data.location} | {data.jobtype === "1" ? "Full-Time" : "Part-Time"}
            </div>
            <div className="div3">{data.description}</div>
          </div>
        ))}
      </div>

      {isPopupOpen && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <h2>{isEditMode ? "Edit Job Post" : "Add Job Post"}</h2>
              <button className="close-btn" onClick={() => {
                setPopupOpen(false);
                resetForm();
              }}>
                ✖
              </button>
            </div>
            <form className="job-form">
              <label>Job Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleInputChange} placeholder="Enter Job Title" />

              <label>Company Name</label>
              <input type="text" name="company" value={formData.company} onChange={handleInputChange} placeholder="Enter Company Name" />

              <label>Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="Enter Location" />

              <label>Job Type</label>
              <select name="jobtype" value={formData.jobtype} onChange={handleInputChange}>
                <option value="">Select Job Type</option>
                <option value="1">Full-Time</option>
                <option value="2">Part-Time</option>
              </select>

              <label>Salary</label>
              <input type="text" name="salary" value={formData.salary} onChange={handleInputChange} placeholder="Enter Salary" />

              <label>Job Description</label>
              <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Enter Job Description"></textarea>

              <button type="button" className="save-btn" onClick={saveJob}>
                {isEditMode ? "Update" : "Save"}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="footer">
        <button className="add-job-btn" onClick={() => {
          setPopupOpen(true);
          resetForm();
        }}>
          Add New Job
        </button>
      </div>
    </div>
  );
};

export default JobPosting;
