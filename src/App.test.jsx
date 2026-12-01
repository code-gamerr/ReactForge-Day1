import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the dashboard title', () => {
    render(<App />);
    expect(screen.getByText('AI Developer Dashboard')).toBeInTheDocument();
  });

  it('displays initial count of 0', () => {
    render(<App />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('increments count when increment button is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    await user.click(incrementButton);
    
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('decrements count when decrement button is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    await user.click(decrementButton);
    
    expect(screen.getByText('-1')).toBeInTheDocument();
  });

  it('resets count to 0 when reset button is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    const resetButton = screen.getByRole('button', { name: /reset/i });
    
    await user.click(incrementButton);
    await user.click(incrementButton);
    await user.click(incrementButton);
    expect(screen.getByText('3')).toBeInTheDocument();
    
    await user.click(resetButton);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('allows multiple increments and decrements', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    
    await user.click(incrementButton);
    await user.click(incrementButton);
    expect(screen.getByText('2')).toBeInTheDocument();
    
    await user.click(decrementButton);
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('renders all three buttons', () => {
    render(<App />);
    
    expect(screen.getByRole('button', { name: /increment/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /decrement/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reset/i })).toBeInTheDocument();
  });
});
