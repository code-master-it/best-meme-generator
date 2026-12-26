import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the meme studio headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /sua ideia/i })).toBeInTheDocument();
});
