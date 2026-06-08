 import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Base backend URL pointing to your Node.js/MySQL local server
const API_URL = 'http://localhost:5000/api/leads';

function App() {
  const [leads, setLeads] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    source: '',
    status: 'New',
    notes: ''
  });

  // Fetch all leads from MySQL database when the dashboard loads
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await axios.get(API_URL);
      setLeads(response.data);
    } catch (error) {
      console.error("Error retrieving CRM leads from MySQL:", error);
    }
  };

  // Track user typing input in the lead creation form
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit a newly generated lead to the MySQL backend
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      // Reset input fields to defaults upon successful submission
      setFormData({ name: '', email: '', source: '', status: 'New', notes: '' });
      fetchLeads(); // Refresh table view
    } catch (error) {
      console.error("Error creating a new lead record:", error);
    }
  };

  // Update specific fields (Status or Notes) using the SQL primary key ID
  const handleUpdateLead = async (id, updatedFields) => {
    try {
      await axios.put(`${API_URL}/${id}`, updatedFields);
      fetchLeads(); // Refresh UI values from DB
    } catch (error) {
      console.error(`Error updating record ID ${id}:`, error);
    }
  };

  // Remove a lead from the MySQL table structure entirely
  const handleDeleteLead = async (id) => {
    if (window.confirm("Are you sure you want to permanently delete this lead?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchLeads();
      } catch (error) {
        console.error(`Error deleting record ID ${id}:`, error);
      }
    }
  };

  return (
    <div className="container">
      <h1>💼 Client Lead Management System (Mini CRM)</h1>
      <p style={{ color: '#666' }}>Connected Engine: <strong>MySQL Database</strong></p>
      <hr />

      {/* New Lead Capture Section */}
      <h2>Add New Lead</h2>
      <form className="lead-form" onSubmit={handleFormSubmit}>
        <input type="text" name="name" placeholder="Client Name" value={formData.name} onChange={handleInputChange} required />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} required />
        <input type="text" name="source" placeholder="Source (e.g. Website, LinkedIn)" value={formData.source} onChange={handleInputChange} required />
        <select name="status" value={formData.status} onChange={handleInputChange}>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Converted">Converted</option>
        </select>
        <input type="text" name="notes" placeholder="Initial follow-up notes" value={formData.notes} onChange={handleInputChange} />
        <button type="submit">Submit Lead</button>
      </form>

      {/* Interactive Operational Workspace */}
      <h2>Lead Workspace Dashboard</h2>
      <table className="leads-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Source</th>
            <th>Status Pipeline</th>
            <th>Notes (Click out to Save)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}> {/* Uses MySQL Auto-Increment Integer 'id' key */}
              <td><strong>#{lead.id}</strong></td>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td><span className="source-badge">{lead.source}</span></td>
              <td>
                <select 
                  className={`status-select status-${lead.status.toLowerCase()}`}
                  value={lead.status} 
                  onChange={(e) => handleUpdateLead(lead.id, { status: e.target.value })}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                </select>
              </td>
              <td>
                <input 
                  type="text" 
                  className="notes-input"
                  defaultValue={lead.notes} 
                  onBlur={(e) => handleUpdateLead(lead.id, { notes: e.target.value })}
                  placeholder="Click here to edit live notes..."
                />
              </td>
              <td>
                <button className="btn-delete" onClick={() => handleDeleteLead(lead.id)}>Remove</button>
              </td>
            </tr>
          ))}
          {leads.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                No client leads currently registered. Use the submission tool above to generate records!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;