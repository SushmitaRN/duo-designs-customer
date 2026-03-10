/**
 * @file         useProducts.js
 * @description  React Query hook to fetch products securely from mock API.
 */

import { useQuery } from '@tanstack/react-query';
import { mockProducts } from '../mock/products.mock';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      // simulated delay
      await new Promise(res => setTimeout(res, 1000));
      return mockProducts;
    }
  });
};

export const useProductDetails = (id) => {
  return useQuery({
    queryKey: ['products', id],
    queryFn: async () => {
      await new Promise(res => setTimeout(res, 1000));
      const prod = mockProducts.find(p => p.id === id);
      if (!prod) throw new Error("Product not found");
      return prod;
    },
    enabled: !!id
  });
};
