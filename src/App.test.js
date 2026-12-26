import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the meme generator title', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /best meme generator/i })).toBeInTheDocument();
});
