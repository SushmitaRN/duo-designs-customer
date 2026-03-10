/**
 * @file         usePincode.js
 * @description  Custom hook to validate and fetch delivery info for a pincode.
 */

import { useState } from 'react';
import { mockPincodes } from '../mock/pincodes.mock';

export const usePincode = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const checkPincodeArea = async (code) => {
    setLoading(true);
    setResult(null);
    
    // Simulate API delay
    await new Promise(res => setTimeout(res, 800));

    const check = mockPincodes.find(p => p.code === code);
    
    if (check) {
      setResult({ success: true, data: check });
    } else {
      setResult({ success: false, message: "Delivery not available for this pincode." });
    }
    
    setLoading(false);
    return check;
  };

  return { checkPincodeArea, loading, result };
};
