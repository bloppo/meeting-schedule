import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';

// Helper to match time format (e.g., 12:34 AM)
const timeRegex = /\d{1,2}:\d{2} (AM|PM)/;

describe('App Layout', () => {
  it('renders the centered header title', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText('Meeting Schedule')).toBeInTheDocument();
  });

  it('renders Mikes Bar link on the left in the header', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    const mikesBarLink = screen.getByText('Mikes Bar');
    expect(mikesBarLink).toBeInTheDocument();
    expect(mikesBarLink).toHaveAttribute('href', '#');
  });

  it('renders the time on the right in the header', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    // Find an element that matches the time format
    const timeElement = screen.getAllByText(timeRegex)[0];
    expect(timeElement).toBeInTheDocument();
  });

  it('renders the Login link in the sidebar', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText('Login')).toBeInTheDocument();
  });

  it('renders Main Content and Footer', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText('Main Content')).toBeInTheDocument();
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });
});
