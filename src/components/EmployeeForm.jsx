import React, { useState } from 'react';
import CustomDropdown from './CustomDropdown';
import '../App.css';

function EmployeeForm() {
  // Input fields ki states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [designation, setDesignation] = useState('');
  
  // Saare employees ko save karne ke liye Array State
  const [employees, setEmployees] = useState([]);
  
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({});

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Valid email required';
    if (!department) newErrors.department = 'Please select a department';
    if (!designation.trim()) newErrors.designation = 'Designation is required';
    return newErrors;
  };

  // 1. ADD EMPLOYEE LOGIC
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Clear errors on successful validation
    setErrors({});

    // Naya employee object banaya
    const newEmployee = {
      id: Date.now(),
      name: name,
      email: email,
      department: department,
      designation: designation
    };

    // Purane employees ke sath naya employee add kar diya
    setEmployees([...employees, newEmployee]);

    setSuccessMessage(`${name} has been added to the ${department} department.`);

    // 2. CLEAR FORM LOGIC
    setName('');
    setEmail('');
    setDepartment('');
    setDesignation('');

    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
  };

  // 3. DELETE EMPLOYEE LOGIC
  const deleteEmployee = (idToDelete) => {
    const updatedEmployees = employees.filter((emp) => emp.id !== idToDelete);
    setEmployees(updatedEmployees);
  };

  return (
    <div className="premium-form-container" style={{ maxWidth: '600px' }}>
      <div className="premium-pill-tag-small">💼 HR SYSTEM</div>
      <h2 className="premium-form-title">Add Employee</h2>
      <p className="premium-form-subtitle">Register a new team member</p>

      {successMessage && (
        <div className="premium-success-alert">
          <span>✅</span> {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Stacked vertically for better form flow */}
        <div className="form-group-vertical">
          <label className="premium-label">Full name</label>
          <input 
            type="text" 
            placeholder="e.g. Sara Ahmed" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            className={`premium-input ${errors.name ? 'input-error' : ''}`}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group-vertical">
          <label className="premium-label">Work email</label>
          <input 
            type="email" 
            placeholder="sara@company.com" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className={`premium-input ${errors.email ? 'input-error' : ''}`}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group-vertical">
          <CustomDropdown
            label="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            options={[
              { value: 'IT', label: 'IT' },
              { value: 'Finance', label: 'Finance' },
              { value: 'HR', label: 'HR' },
              { value: 'Marketing', label: 'Marketing' }
            ]}
            error={errors.department}
          />
        </div>

        <div className="form-group-vertical">
          <label className="premium-label">Designation</label>
          <input 
            type="text" 
            placeholder="e.g. Developer" 
            value={designation} 
            onChange={(e) => setDesignation(e.target.value)}
            className={`premium-input ${errors.designation ? 'input-error' : ''}`}
          />
          {errors.designation && <span className="error-message">{errors.designation}</span>}
        </div>

        <button type="submit" className="premium-btn-secondary">
          <span>✓</span> Register Employee
        </button>
      </form>

      {/* DISPLAY EMPLOYEES LOGIC */}
      <div className="premium-table-container">
        <h3 className="premium-form-title" style={{ fontSize: '20px', marginTop: '32px', marginBottom: '16px' }}>Employee Directory</h3>
        
        {/* Empty State */}
        {employees.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <p className="empty-state-text">No employees added yet</p>
            <p className="empty-state-subtext">Add your first team member using the form above</p>
          </div>
        )}

        {/* Desktop Table View */}
        {employees.length > 0 && (
          <>
            <div className="premium-table-wrapper">
              <table className="premium-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => (
                    <tr key={emp.id}>
                      <td style={{ fontWeight: '600' }}>{emp.name}</td>
                      <td>{emp.email}</td>
                      <td>
                        <span className="premium-dept-badge">{emp.department}</span>
                      </td>
                      <td>{emp.designation}</td>
                      <td>
                        <button 
                          onClick={() => deleteEmployee(emp.id)} 
                          className="premium-delete-icon-btn"
                          title="Delete employee"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="premium-mobile-view">
              {employees.map((emp) => (
                <div key={emp.id} className="premium-employee-card">
                  <div className="employee-card-header">
                    <h4>{emp.name}</h4>
                    <button 
                      onClick={() => deleteEmployee(emp.id)} 
                      className="premium-card-delete-icon"
                      title="Delete employee"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="employee-card-body">
                    <div className="card-row">
                      <span className="card-label">Email</span>
                      <span className="card-value">{emp.email}</span>
                    </div>
                    <div className="card-row">
                      <span className="card-label">Department</span>
                      <span className="premium-dept-badge">{emp.department}</span>
                    </div>
                    <div className="card-row">
                      <span className="card-label">Designation</span>
                      <span className="card-value">{emp.designation}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default EmployeeForm;