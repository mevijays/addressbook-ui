import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import HomePage from '../../pages/HomePage';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

describe('HomePage', () => {
    it('should render hero section', () => {
        renderWithProviders(<HomePage />);

        expect(screen.getByText('Address Book')).toBeTruthy();
        expect(screen.getByText(/Manage all your contacts/)).toBeTruthy();
    });

    it('should render quick action cards', () => {
        renderWithProviders(<HomePage />);

        expect(screen.getByText('View Users')).toBeTruthy();
        expect(screen.getByText('Add Address')).toBeTruthy();
    });

    it('should render features section', () => {
        renderWithProviders(<HomePage />);

        expect(screen.getByText('Features')).toBeTruthy();
        expect(screen.getByText('Quick Search')).toBeTruthy();
        expect(screen.getByText('Easy Editing')).toBeTruthy();
        expect(screen.getByText('Dark Mode')).toBeTruthy();
    });

    it('should have link to users page', () => {
        renderWithProviders(<HomePage />);

        const usersLink = screen.getByRole('link', { name: /View Users/ });
        expect(usersLink.getAttribute('href')).toBe('/users');
    });

    it('should have link to add page', () => {
        renderWithProviders(<HomePage />);

        const addLink = screen.getByRole('link', { name: /Add Address/ });
        expect(addLink.getAttribute('href')).toBe('/add');
    });
});
