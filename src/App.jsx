import React, { useState, useRef } from 'react';
import BiodataForm from './components/BiodataForm';
import BiodataCard from './components/BiodataCard';
import jsPDF from 'jspdf';
import './App.css';

function App() {
  const [biodata, setBiodata] = useState(null);
  const [showForm, setShowForm] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const biodataRef = useRef(null);

  const handleBiodataSubmit = (data) => {
    setBiodata(data);
    setShowForm(false);
  };

  const handleEdit = () => {
    setShowForm(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const handleDownloadPDF = async () => {
    if (!biodata) return;
    
    setIsGenerating(true);
    
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 20;
      const contentWidth = pageWidth - (margin * 2);
      let yPos = margin;

      // Add photo if exists
      if (biodata.photo) {
        const imgSize = 40;
        const imgX = (pageWidth - imgSize) / 2;
        pdf.addImage(biodata.photo, 'JPEG', imgX, yPos, imgSize, imgSize);
        yPos += imgSize + 15;
      }

      // Helper function to add section
      const addSection = (title, fields) => {
        // Check if we need a new page
        if (yPos > 250) {
          pdf.addPage();
          yPos = margin;
        }

        // Section title with blue bar
        pdf.setDrawColor(74, 123, 222);
        pdf.setFillColor(74, 123, 222);
        pdf.rect(margin, yPos, 2, 6, 'F');
        
        pdf.setTextColor(74, 123, 222);
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text(title, margin + 5, yPos + 4.5);
        
        yPos += 10;

        // Fields
        pdf.setTextColor(0, 0, 0);
        pdf.setFontSize(10);
        
        fields.forEach(field => {
          if (field.value) {
            pdf.setFont('helvetica', 'normal');
            pdf.text(`${field.label}:`, margin + 5, yPos);
            
            pdf.setFont('helvetica', 'normal');
            
            // Handle links specially
            if (field.link) {
              pdf.setTextColor(74, 123, 222);
              pdf.textWithLink(field.value, 65, yPos, { url: field.value });
              pdf.setTextColor(0, 0, 0);
            } else {
              // Handle long text with wrapping
              const textLines = pdf.splitTextToSize(field.value, contentWidth - 60);
              pdf.text(textLines, 65, yPos);
              if (textLines.length > 1) {
                yPos += (textLines.length - 1) * 5;
              }
            }
            
            yPos += 7;
          }
        });

        yPos += 5;
      };

      // Personal Information
      addSection('Personal Information', [
        { label: 'Name', value: biodata.fullName },
        { label: 'Date of Birth', value: formatDate(biodata.dateOfBirth) },
        { label: 'Height', value: biodata.height },
        { label: 'Weight', value: biodata.weight },
        { label: 'Blood Group', value: biodata.bloodGroup },
        { label: 'Marital Status', value: biodata.maritalStatus },
      ]);

      // Education & Career
      addSection('Education & Career', [
        { label: 'Education', value: biodata.education },
        { label: 'Occupation', value: biodata.occupation },
        { label: 'Work Location', value: biodata.workLocation },
      ]);

      // Family Details
      addSection('Family Details', [
        { label: "Father's Name", value: biodata.fatherName },
        { label: "Mother's Name", value: biodata.motherName },
        { label: 'Siblings', value: biodata.siblings },
      ]);

      // Contact Information
      addSection('Contact Information', [
        { label: 'Contact Number', value: biodata.contactNumber },
        { label: 'Email', value: biodata.email },
        { label: 'Portfolio Link', value: biodata.portfolio, link: true },
        { label: 'Address', value: biodata.address },
      ]);

      pdf.save(`${biodata.fullName || 'biodata'}_biodata.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Marriage Biodata</h1>
          <p>Create your professional marriage biodata</p>
        </header>

        {showForm ? (
          <BiodataForm 
            onSubmit={handleBiodataSubmit} 
            initialData={biodata}
          />
        ) : (
          <div className="biodata-view">
            <div className="action-buttons no-print">
              <button onClick={handleEdit} className="btn-secondary">
                Edit Biodata
              </button>
              <button onClick={handlePrint} className="btn-secondary">
                Print
              </button>
              <button 
                onClick={handleDownloadPDF} 
                className="btn-primary"
                disabled={isGenerating}
              >
                {isGenerating ? 'Generating PDF...' : 'Download PDF'}
              </button>
            </div>
            <div ref={biodataRef}>
              <BiodataCard data={biodata} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
