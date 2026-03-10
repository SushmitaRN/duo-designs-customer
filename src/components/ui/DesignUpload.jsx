/**
 * @file         DesignUpload.jsx
 * @description  Reusable UI component for uploading custom designs or
 *               picking pre-made designs for custom prints.
 *
 * @module       components/ui/DesignUpload
 * @author       Duo Designs Dev Team
 * @version      1.0.0
 * @created      2025-03-10
 *
 * @dependencies
 *   - react (useState)
 *   - react-hot-toast
 */

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import PropTypes from 'prop-types';

/**
 * @component DesignUpload
 * @description Widget for custom design configuration (upload or pre-made).
 *
 * @param {Object} props
 * @param {Object} props.designPreview - Current design state { type, name, thumb }
 * @param {Function} props.onDesignUpload - Callback triggered when file is uploaded or chosen
 * @param {Function} props.onRemoveDesign - Callback triggered when design is cleared
 *
 * @returns {JSX.Element} Design upload configuration layout
 */
const DesignUpload = ({ designPreview, onDesignUpload, onRemoveDesign }) => {
  const [designOpen, setDesignOpen] = useState(false);
  const [designType, setDesignType] = useState('upload'); // 'upload' or 'premade'

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File too large! Maximum size is 10MB.');
        return;
      }
      onDesignUpload({ type: 'upload', name: file.name, thumb: '🖼️' });
    }
  };

  const handlePremadeSelect = (emoji) => {
    onDesignUpload({ type: 'premade', name: 'Pre-made design selected', thumb: emoji });
  };

  return (
    <div className="design-section">
      <div className="design-header">
        🎨 Custom Design
        <button className="design-toggle" onClick={() => setDesignOpen(!designOpen)}>Optional</button>
      </div>
      <div className="design-body" style={{ display: designOpen ? 'block' : 'none' }}>
        <div className="design-tabs">
          <button className={`design-tab ${designType === 'upload' ? 'active' : ''}`} onClick={() => setDesignType('upload')}>Upload My Design</button>
          <button className={`design-tab ${designType === 'premade' ? 'active' : ''}`} onClick={() => setDesignType('premade')}>Pick Pre-made</button>
        </div>

        {designType === 'upload' && (
          <div id="design-upload-panel">
            <div className="upload-zone" onClick={() => document.getElementById('file-input-ui').click()}>
              <input type="file" id="file-input-ui" className="hidden" style={{display: 'none'}} accept=".png,.jpg,.jpeg" onChange={handleFileUpload} />
              <div className="upload-icon">⬆️</div>
              <div className="upload-text">Click to Upload Your Design</div>
              <div className="upload-hint">PNG or JPG only · Maximum 10MB</div>
            </div>
          </div>
        )}

        {designType === 'premade' && (
          <div id="design-premade-panel">
            <div className="premade-grid">
              {['🌟', '🔥', '💀', '🌊', '🏔️', '⚡', '🎭', '🌈'].map((emoji, idx) => (
                <div 
                  key={idx} 
                  className={`premade-design ${designPreview?.thumb === emoji ? 'active' : ''}`} 
                  onClick={() => handlePremadeSelect(emoji)}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        )}

        {designPreview && (
          <div className="design-preview show">
            <div className="preview-thumb">{designPreview.thumb}</div>
            <div className="preview-name">{designPreview.name}</div>
            <button className="remove-design" onClick={onRemoveDesign}>✕</button>
          </div>
        )}
      </div>
    </div>
  );
};

DesignUpload.propTypes = {
  designPreview: PropTypes.shape({
    type: PropTypes.string,
    name: PropTypes.string,
    thumb: PropTypes.string
  }),
  onDesignUpload: PropTypes.func.isRequired,
  onRemoveDesign: PropTypes.func.isRequired
};

export default DesignUpload;
