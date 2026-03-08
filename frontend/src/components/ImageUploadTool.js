import React, { useState } from 'react';
import { dishAPI } from '../utils/api';
import { Upload, X, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import '../styles/ImageUploadTool.css';

const ImageUploadTool = () => {
  const [files, setFiles] = useState({});
  const [uploading, setUploading] = useState({});
  const [uploadedImages, setUploadedImages] = useState({});
  const [draggedOver, setDraggedOver] = useState(false);

  const dishesToUpload = [
    'Masala Dosa',
    'Idli Sambhar',
    'Paneer Butter Masala',
    'Chicken Biryani',
    'Vada',
    'Filter Coffee',
    'Gulab Jamun',
    'Pongal',
    'Curd Rice',
    'Samosa',
    'JB Meals',
    'Mushroom Biryani',
    'Paneer Fried Rice',
    'Mushroom Fried Rice',
    'Gobi 65',
    'Gobi Manchurian',
    'Paneer Pepper Fry',
    'Paneer Manchurian',
    'Mushroom 65',
    'Chilli Paneer',
    'Mushroom Noodles',
    'Chilli Parotta'
  ];

  const handleFileSelect = (dishName, e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFiles(prev => ({
        ...prev,
        [dishName]: file
      }));
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDraggedOver(true);
  };

  const handleDragLeave = () => {
    setDraggedOver(false);
  };

  const handleDrop = (dishName, e) => {
    e.preventDefault();
    setDraggedOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setFiles(prev => ({
        ...prev,
        [dishName]: file
      }));
    }
  };

  const uploadImage = async (dishName) => {
    const file = files[dishName];
    if (!file) {
      toast.error(`Please select an image for ${dishName}`);
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    try {
      setUploading(prev => ({
        ...prev,
        [dishName]: true
      }));

      const response = await dishAPI.uploadImage(formData);
      const imageUrl = response.data.data.imageUrl;

      setUploadedImages(prev => ({
        ...prev,
        [dishName]: imageUrl
      }));

      toast.success(`Image uploaded for ${dishName}`);
    } catch (error) {
      toast.error(`Failed to upload image for ${dishName}`);
    } finally {
      setUploading(prev => ({
        ...prev,
        [dishName]: false
      }));
    }
  };

  const uploadAllImages = async () => {
    const dishesWithFiles = Object.keys(files);
    if (dishesWithFiles.length === 0) {
      toast.error('Please select at least one image');
      return;
    }

    for (const dishName of dishesWithFiles) {
      await uploadImage(dishName);
    }
  };

  const removeFile = (dishName) => {
    setFiles(prev => {
      const newFiles = { ...prev };
      delete newFiles[dishName];
      return newFiles;
    });
  };

  const copyAllUrls = () => {
    const urls = Object.entries(uploadedImages)
      .map(([dishName, url]) => `${dishName}: ${url}`)
      .join('\n');
    
    navigator.clipboard.writeText(urls);
    toast.success('All image URLs copied to clipboard');
  };

  return (
    <div className="image-upload-tool">
      <div className="container">
        <div className="tool-header">
          <h1>🖼️ Food Image Upload Tool</h1>
          <p>Upload images for all dishes easily</p>
        </div>

        <div className="tool-info">
          <div className="info-card">
            <h3>📋 How to Use:</h3>
            <ol>
              <li>Select an image for each dish below</li>
              <li>Drag & drop or click to select files (JPG, PNG, WebP)</li>
              <li>Click "Upload All" or upload one by one</li>
              <li>Copy the URLs and save them for reference</li>
              <li>Go to Dish Management to assign images to dishes</li>
            </ol>
          </div>

          <div className="info-card success">
            <h3>✅ File Requirements:</h3>
            <ul>
              <li>Formats: JPG, JPEG, PNG, WebP</li>
              <li>Max size: 5 MB per image</li>
              <li>Recommended: 300x200px or similar aspect ratio</li>
            </ul>
          </div>
        </div>

        {Object.keys(uploadedImages).length > 0 && (
          <div className="success-section">
            <h2>✅ Uploaded Images ({Object.keys(uploadedImages).length})</h2>
            <button className="btn-copy-all" onClick={copyAllUrls}>
              📋 Copy All URLs
            </button>
            <div className="uploaded-list">
              {Object.entries(uploadedImages).map(([dishName, url]) => (
                <div key={dishName} className="uploaded-item">
                  <CheckCircle size={20} className="check-icon" />
                  <div className="uploaded-info">
                    <p className="dish-name">{dishName}</p>
                    <p className="image-url">{url}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="upload-actions">
          <button 
            className="btn btn-primary"
            onClick={uploadAllImages}
            disabled={Object.keys(files).length === 0}
          >
            <Upload size={20} />
            Upload All ({Object.keys(files).length})
          </button>
        </div>

        <div className="dishes-upload-grid">
          {dishesToUpload.map(dishName => (
            <div key={dishName} className="dish-upload-card">
              <h3>{dishName}</h3>

              <div
                className={`file-drop-zone ${draggedOver ? 'dragover' : ''} ${files[dishName] ? 'has-file' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(dishName, e)}
              >
                {files[dishName] ? (
                  <div className="file-info">
                    <CheckCircle size={32} className="check" />
                    <p className="file-name">{files[dishName].name}</p>
                    <p className="file-size">
                      {(files[dishName].size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div className="drop-hint">
                    <Upload size={32} />
                    <p>Drag & drop image here</p>
                    <p className="or">or</p>
                    <label className="file-label">
                      Click to browse
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/jpg, image/webp"
                        onChange={(e) => handleFileSelect(dishName, e)}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="card-actions">
                {uploadedImages[dishName] && (
                  <div className="uploaded-badge">
                    <CheckCircle size={16} />
                    Uploaded
                  </div>
                )}

                {files[dishName] && (
                  <button
                    className="btn-action"
                    onClick={() => removeFile(dishName)}
                  >
                    <X size={18} />
                  </button>
                )}

                <button
                  className="btn btn-small"
                  onClick={() => uploadImage(dishName)}
                  disabled={!files[dishName] || uploading[dishName]}
                >
                  {uploading[dishName] ? '⏳ Uploading...' : '📤 Upload'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageUploadTool;
