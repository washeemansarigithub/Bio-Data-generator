import React from 'react';
import './BiodataCard.css';

function BiodataCard({ data }) {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const InfoRow = ({ label, value }) => {
    if (!value) return null;
    return (
      <div className="info-row">
        <div className="label">{label}:</div>
        <div className="value">{value}</div>
      </div>
    );
  };

  return (
    <div className="biodata-card">
      <div className="biodata-container">
        {data.photo && (
          <div className="photo-section">
            <img src={data.photo} alt={data.fullName} />
          </div>
        )}

        <div className="info-section">
          <div className="section-header">
            <div className="blue-bar"></div>
            <h3 className="section-title">Personal Information</h3>
          </div>
          <div className="info-grid">
            <InfoRow label="Name" value={data.fullName} />
            <InfoRow label="Date of Birth" value={formatDate(data.dateOfBirth)} />
            <InfoRow label="Height" value={data.height} />
            <InfoRow label="Weight" value={data.weight} />
            <InfoRow label="Blood Group" value={data.bloodGroup} />
            <InfoRow label="Marital Status" value={data.maritalStatus} />
          </div>
        </div>

        

        <div className="info-section">
          <div className="section-header">
            <div className="blue-bar"></div>
            <h3 className="section-title">Education & Career</h3>
          </div>
          <div className="info-grid">
            <InfoRow label="Education" value={data.education} />
            <InfoRow label="Occupation" value={data.occupation} />
            <InfoRow label="Work Location" value={data.workLocation} />
          </div>
        </div>

        <div className="info-section">
          <div className="section-header">
            <div className="blue-bar"></div>
            <h3 className="section-title">Family Details</h3>
          </div>
          <div className="info-grid">
            <InfoRow label="Father's Name" value={data.fatherName} />
            <InfoRow label="Mother's Name" value={data.motherName} />
            <InfoRow label="Siblings" value={data.siblings} />
          </div>
        </div>

        <div className="info-section">
          <div className="section-header">
            <div className="blue-bar"></div>
            <h3 className="section-title">Contact Information</h3>
          </div>
          <div className="info-grid">
            <InfoRow label="Contact Number" value={data.contactNumber} />
            <InfoRow label="Email" value={data.email} />
            {data.portfolio && (
              <div className="info-row">
                <div className="label">Portfolio Link:</div>
                <div className="value">
                  <a href={data.portfolio} target="_blank" rel="noopener noreferrer">
                    {data.portfolio}
                  </a>
                </div>
              </div>
            )}
            <InfoRow label="Address" value={data.address} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BiodataCard;
