/**
 * @file         orders.mock.js
 * @description  Mock data for user orders.
 */

export const mockOrders = [
  { id: "DD-2025-0049", date: "Oct 12, 2025", total: 1125.50, items: 3, status: "Shipped", expectedDelivery: "Oct 16, 2025", timeline: [{ status: "Order Placed", date: "Oct 12, 2025 - 10:30 AM", active: true }, { status: "Design Approved", date: "Oct 12, 2025 - 02:15 PM", active: true }, { status: "Printing Done", date: "Oct 13, 2025 - 11:00 AM", active: true }, { status: "Shipped", date: "Oct 14, 2025 - 09:45 AM", active: true, remark: "Courier: Bluedart (Tracking: BD123456789)" }, { status: "Out for Delivery", date: "Expected by Oct 16", active: false }, { status: "Delivered", date: "Pending", active: false }] },
  { id: "DD-2025-0032", date: "Sep 28, 2025", total: 499.00, items: 1, status: "Delivered", expectedDelivery: "Oct 02, 2025", timeline: [{ status: "Order Placed", active: true }, { status: "Delivered", date: "Oct 02, 2025 - 11:20 AM", active: true }] },
  { id: "DD-2025-0015", date: "Aug 15, 2025", total: 1498.00, items: 2, status: "Delivered", expectedDelivery: "Aug 20, 2025", timeline: [{ status: "Order Placed", active: true }, { status: "Delivered", date: "Aug 19, 2025 - 04:30 PM", active: true }] },
  { id: "DD-2025-0005", date: "Jul 10, 2025", total: 850.00, items: 2, status: "Cancelled", expectedDelivery: "-", timeline: [{ status: "Order Placed", active: true }, { status: "Cancelled", date: "Jul 11, 2025 - 09:00 AM", active: true, remark: "Cancelled by user" }] }
];
