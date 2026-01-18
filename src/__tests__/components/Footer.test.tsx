import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import Footer from '../../components/Layout/Footer';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

describe('Footer', () => {
    it('should render footer content', () => {
        renderWithProviders(<Footer />);

        expect(screen.getAllByText(/Address Book/).length).toBeGreaterThan(0);
    });

    it('should render footer links', () => {
        renderWithProviders(<Footer />);

        expect(screen.getByText('Privacy')).toBeTruthy();
        expect(screen.getByText('Terms')).toBeTruthy();
        expect(screen.getByText('Help')).toBeTruthy();
    });

    it('should render copyright text', () => {
        renderWithProviders(<Footer />);

        expect(screen.getByText(/All rights reserved/)).toBeTruthy();
    });

    it('should display current year in copyright', () => {
        renderWithProviders(<Footer />);

        const currentYear = new Date().getFullYear().toString();
        expect(screen.getByText(new RegExp(currentYear))).toBeTruthy();
    });

    it('should have footer element', () => {
        const { container } = renderWithProviders(<Footer />);

        expect(container.querySelector('footer')).toBeTruthy();
    });
});
