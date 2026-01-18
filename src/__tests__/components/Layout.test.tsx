import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import Layout from '../../components/Layout/Layout';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

describe('Layout', () => {
    it('should render header and footer', () => {
        const { container } = renderWithProviders(
            <Layout>
                <div>Test Content</div>
            </Layout>
        );

        // Check for header and footer elements
        expect(container.querySelector('header')).toBeTruthy();
        expect(container.querySelector('footer')).toBeTruthy();
    });

    it('should render children content', () => {
        renderWithProviders(
            <Layout>
                <div>Test Child Content</div>
            </Layout>
        );

        expect(screen.getByText('Test Child Content')).toBeTruthy();
    });

    it('should have proper layout structure', () => {
        const { container } = renderWithProviders(
            <Layout>
                <div>Content</div>
            </Layout>
        );

        // Check main wrapper exists
        expect(container.querySelector('header')).toBeTruthy();
        expect(container.querySelector('footer')).toBeTruthy();
        expect(container.querySelector('main')).toBeTruthy();
    });

    it('should have navigation in header', () => {
        const { container } = renderWithProviders(
            <Layout>
                <div>Content</div>
            </Layout>
        );

        expect(container.querySelector('nav')).toBeTruthy();
    });
});
