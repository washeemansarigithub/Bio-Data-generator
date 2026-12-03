import React, { useState, useRef, useEffect } from 'react';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import './ImageCropper.css';

function ImageCropper({ onImageCropped, onCancel }) {
  const [imgSrc, setImgSrc] = useState('');
  const [crop, setCrop] = useState({
    unit: '%',
    width: 100,
    aspect: 1,
  });
  const [completedCrop, setCompletedCrop] = useState(null);
  const imgRef = useRef(null);
  const previewCanvasRef = useRef(null);

  const onSelectFile = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();
      reader.addEventListener('load', () =>
        setImgSrc(reader.result?.toString() || '')
      );
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const onImageLoad = (e) => {
    const { width, height } = e.currentTarget;
    const size = Math.min(width, height);
    const x = (width - size) / 2;
    const y = (height - size) / 2;
    
    setCrop({
      unit: 'px',
      width: size,
      height: size,
      x: x,
      y: y,
      aspect: 1,
    });
  };

  const generateCroppedImage = async () => {
    if (!completedCrop || !imgRef.current) {
      return;
    }

    const image = imgRef.current;
    const canvas = document.createElement('canvas');
    const crop = completedCrop;

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    const ctx = canvas.getContext('2d');

    const pixelRatio = window.devicePixelRatio;
    canvas.width = crop.width * pixelRatio * scaleX;
    canvas.height = crop.height * pixelRatio * scaleY;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.imageSmoothingQuality = 'high';

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width * scaleX,
      crop.height * scaleY
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          console.error('Canvas is empty');
          return;
        }
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          resolve(reader.result);
        };
      }, 'image/jpeg', 1);
    });
  };

  const handleSave = async () => {
    const croppedImage = await generateCroppedImage();
    if (croppedImage) {
      onImageCropped(croppedImage);
    }
  };

  return (
    <div className="image-cropper-overlay">
      <div className="image-cropper-modal">
        <div className="cropper-header">
          <h3>Upload Profile Photo</h3>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        
        <div className="cropper-body">
          {!imgSrc && (
            <div className="file-upload-area">
              <input
                type="file"
                accept="image/*"
                onChange={onSelectFile}
                id="file-input"
                className="file-input"
              />
              <label htmlFor="file-input" className="file-label">
                <div className="upload-icon">📷</div>
                <p>Click to choose a photo</p>
                <span className="upload-hint">JPG, PNG or GIF</span>
              </label>
            </div>
          )}

          {imgSrc && (
            <div className="crop-container">
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={1}
                circularCrop
              >
                <img
                  ref={imgRef}
                  alt="Crop me"
                  src={imgSrc}
                  onLoad={onImageLoad}
                  className="crop-image"
                />
              </ReactCrop>
              <p className="crop-hint">Drag to adjust • Photo will be circular</p>
            </div>
          )}
        </div>

        <div className="cropper-footer">
          <button className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          {imgSrc && (
            <button className="btn-save" onClick={handleSave}>
              Save Photo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ImageCropper;
