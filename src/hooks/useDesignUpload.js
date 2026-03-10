/**
 * @file         useDesignUpload.js
 * @description  Custom hook to handle file uploads and validation.
 */

import { useState } from 'react';
import toast from 'react-hot-toast';
import { MAX_UPLOAD_SIZE } from '../constants/app';

export const useDesignUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const validateAndUpload = async (file) => {
    if (!file) return null;

    if (file.size > MAX_UPLOAD_SIZE) {
      toast.error('File size exceeds 10MB limit.');
      return null;
    }

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      toast.error('Only JPG and PNG files are allowed.');
      return null;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 20) {
      await new Promise(r => setTimeout(r, 200));
      setUploadProgress(i);
    }

    setIsUploading(false);
    return { type: 'upload', name: file.name, thumb: '🖼️', size: file.size };
  };

  return { validateAndUpload, isUploading, uploadProgress };
};
