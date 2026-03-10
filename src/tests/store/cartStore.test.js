import { describe, it, expect, beforeEach } from 'vitest';
import useCartStore from '../../src/store/cartStore';

// Assuming standard zustand store structure

describe('Cart Store', () => {
  const initialStoreState = useCartStore.getState();

  beforeEach(() => {
    useCartStore.setState(initialStoreState, true);
  });

  it('adds an item to the cart', () => {
    const item = { id: 1, name: 'Test Tee', price: 499, qty: 1 };
    useCartStore.getState().addItem(item);
    
    const { items } = useCartStore.getState();
    expect(items.length).toBe(1);
    expect(items[0].name).toBe('Test Tee');
  });

  it('removes an item from the cart', () => {
    const item = { id: 1, name: 'Test Tee', price: 499, qty: 1 };
    useCartStore.getState().addItem(item);
    
    // Check it's there
    expect(useCartStore.getState().items.length).toBe(1);
    
    // Remove it
    useCartStore.getState().removeItem(1);
    expect(useCartStore.getState().items.length).toBe(0);
  });

  it('clears the cart', () => {
    useCartStore.getState().addItem({ id: 1, name: 'Test', price: 100, qty: 1 });
    useCartStore.getState().clearCart();
    
    expect(useCartStore.getState().items.length).toBe(0);
  });
});
