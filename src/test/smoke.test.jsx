import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LanguageProvider from '../i18n/LanguageProvider';
import ThemeProvider from '../context/ThemeProvider';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import Investment from '../pages/Investment';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';

function renderPage(ui, route = '/') {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </LanguageProvider>
    </ThemeProvider>,
  );
}

const PAGES = [
  ['Home', Home, '/'],
  ['About', About, '/about'],
  ['Services', Services, '/services'],
  ['Investment', Investment, '/investment'],
  ['Contact', Contact, '/contact'],
  ['NotFound', NotFound, '/does-not-exist'],
];

describe('page smoke tests', () => {
  it.each(PAGES)('renders %s without crashing', (_name, PageComponent, route) => {
    renderPage(<PageComponent />, route);
    expect(document.querySelector('main')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0);
  });
});
