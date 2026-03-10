/**
 * @file         useOrders.js
 * @description  React Query hook to fetch user orders.
 */

import { useQuery } from '@tanstack/react-query';
import { mockOrders } from '../mock/orders.mock';
import useAuthStore from '../store/authStore';

export const useOrders = () => {
  const user = useAuthStore(state => state.user);

  return useQuery({
    queryKey: ['orders', user?.email],
    queryFn: async () => {
      if (!user) throw new Error("Not logged in");
      await new Promise(res => setTimeout(res, 1500)); // Simulate longer network
      return mockOrders;
    },
    enabled: !!user
  });
};
