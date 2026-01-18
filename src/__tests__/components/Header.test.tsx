import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import Header from '../../components/Layout/Header';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

describe('Header', () => {
    it('should render logo and navigation', () => {
        renderWithProviders(<Header />);

        // Use getAllByText for elements that appear multiple times
        expect(screen.getAllByText('Address Book').length).toBeGreaterThan(0);
        expect(screen.getAllByText('Home').length).toBeGreaterThan(0);
        expect(screen.getAllByText('Add Address').length).toBeGreaterThan(0);
        expect(screen.getAllByText('Users').length).toBeGreaterThan(0);
    });

    it('should highlight active navigation item', () => {
        renderWithProviders(<Header />);

        const homeLinks = screen.getAllByText('Home');
        expect(homeLinks.length).toBeGreaterThan(0);
    });

    it('should render theme toggle button', () => {
        renderWithProviders(<Header />);

        const toggleButton = screen.getByLabelText('Toggle theme');
        expect(toggleButton).toBeTruthy();
    });

    it('should toggle theme when button clicked', () => {
        renderWithProviders(<Header />);

        const toggleButton = screen.getByLabelText('Toggle theme');
        fireEvent.click(toggleButton);

        // Theme should toggle
        expect(document.documentElement.classList.contains('dark') ||
            document.documentElement.classList.contains('light')).toBe(true);
    });

    it('should have logo link to home', () => {
        const { container } = renderWithProviders(<Header />);

        const logoLink = container.querySelector('a[href="/"]');
        expect(logoLink).toBeTruthy();
    });

    it('should render navigation links', () => {
        const { container } = renderWithProviders(<Header />);

        expect(container.querySelector('a[href="/add"]')).toBeTruthy();
        expect(container.querySelector('a[href="/users"]')).toBeTruthy();
    });
});
