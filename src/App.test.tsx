import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio hero and product section', () => {
  render(<App />);
  const heroNameElement = screen.getByText(/べるす・らま/i);
  expect(heroNameElement).toBeInTheDocument();
  const productsTitle = screen.getByText(/Products/i);
  expect(productsTitle).toBeInTheDocument();
});
