import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import ProductCard from '../../src/components/ui/ProductCard';

describe('ProductCard Component', () => {
  const mockProduct = {
    id: 'test-1',
    name: 'Oversized Premium Tee',
    price: 999,
    oldPrice: 1299,
    category: 'T-Shirts'
  };

  const renderWithRouter = (ui) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('renders product details correctly', () => {
    renderWithRouter(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Oversized Premium Tee')).toBeDefined();
    expect(screen.getByText('₹999')).toBeDefined();
    expect(screen.getByText('₹1299')).toBeDefined();
  });

  it('displays Add to Cart button', () => {
    renderWithRouter(<ProductCard product={mockProduct} />);
    
    const btn = screen.getByText('Add to Cart');
    expect(btn).toBeDefined();
  });
});
