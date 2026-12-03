import React, { useState } from 'react';
import ImageCropper from './ImageCropper';
import './BiodataForm.css';

function BiodataForm({ onSubmit, initialData }) {
  const [showCropper, setShowCropper] = useState(false);
  const [formData, setFormData] = useState(initialData || {
    fullName: '',
    dateOfBirth: '',
    height: '',
    weight: '',
    bloodGroup: '',
    maritalStatus: 'Never Married',
    education: '',
    occupation: '',
    workLocation: '',
    fatherName: '',
    motherName: '',
    siblings: '',
    contactNumber: '',
    email: '',
    address: '',
    portfolio: '',
    photo: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoClick = () => {
    setShowCropper(true);
  };

  const handleImageCropped = (croppedImage) => {
    setFormData(prev => ({
      ...prev,
      photo: croppedImage
    }));
    setShowCropper(false);
  };

  const handleCropperCancel = () => {
    setShowCropper(false);
  };

  const handleRemovePhoto = () => {
    setFormData(prev => ({
      ...prev,
      photo: ''
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <>
    <form className="biodata-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>Personal Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Height</label>
            <input
              type="text"
              name="height"
              placeholder="e.g., 5.8"
              value={formData.height}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Weight</label>
            <input
              type="text"
              name="weight"
              placeholder="e.g., 62"
              value={formData.weight}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Blood Group</label>
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>

          <div className="form-group">
            <label>Marital Status</label>
            <select
              name="maritalStatus"
              value={formData.maritalStatus}
              onChange={handleChange}
            >
              <option value="Never Married">Never Married</option>
              <option value="Divorced">Divorced</option>
              <option value="Widowed">Widowed</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Photo (Optional)</label>
            <div className="photo-upload-section">
              {formData.photo ? (
                <div className="photo-preview">
                  <img src={formData.photo} alt="Preview" />
                  <div className="photo-actions">
                    <button type="button" onClick={handlePhotoClick} className="btn-change-photo">
                      Change Photo
                    </button>
                    <button type="button" onClick={handleRemovePhoto} className="btn-remove-photo">
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button type="button" onClick={handlePhotoClick} className="btn-upload-photo">
                  <span className="upload-icon">📷</span>
                  <span>Upload Photo</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

  

      <div className="form-section">
        <h2>Education & Career</h2>
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Education *</label>
            <input
              type="text"
              name="education"
              placeholder="e.g., B.Tech in Information Technology"
              value={formData.education}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Occupation *</label>
            <input
              type="text"
              name="occupation"
              placeholder="e.g., Software Engineer at Titan Engineering & Automation Technology"
              value={formData.occupation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Work Location</label>
            <input
              type="text"
              name="workLocation"
              placeholder="e.g., Bangalore, Karnataka"
              value={formData.workLocation}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2>Family Details</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Father's Name</label>
            <input
              type="text"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Mother's Name</label>
            <input
              type="text"
              name="motherName"
              value={formData.motherName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Siblings</label>
            <input
              type="text"
              name="siblings"
              placeholder="e.g., 4 Brothers(Married) & 4 Sisters(Married)"
              value={formData.siblings}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2>Contact Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Contact Number *</label>
            <input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Portfolio Link</label>
            <input
              type="url"
              name="portfolio"
              placeholder="e.g., https://yourportfolio.com"
              value={formData.portfolio}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
            ></textarea>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Generate Biodata
        </button>
      </div>
    </form>

    {showCropper && (
      <ImageCropper
        onImageCropped={handleImageCropped}
        onCancel={handleCropperCancel}
      />
    )}
    </>
  );
}

export default BiodataForm;
