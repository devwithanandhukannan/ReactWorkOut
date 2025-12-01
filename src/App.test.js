// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders anandhu text', () => { // Changed test description
  render(<App />);
  // Check for the text "anandhu" (case insensitive)
  const linkElement = screen.getByText(/anandhu/i); 
  expect(linkElement).toBeInTheDocument();
});
