import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import UsersPage from '../../pages/UsersPage';

// Mock the address service
jest.mock('../../services/addressService', () => ({
    __esModule: true,
    default: {
        getAll: jest.fn().mockResolvedValue([
            {
                id: 1,
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                phone: '555-1234',
                street: '123 Main St',
                city: 'New York',
                state: 'NY',
                zipCode: '10001',
                country: 'USA',
            },
        ]),
        getById: jest.fn().mockResolvedValue({
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '555-1234',
            street: '123 Main St',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'USA',
        }),
        delete: jest.fn().mockResolvedValue(undefined),
    },
}));

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

describe('UsersPage', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render page title', async () => {
        renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(screen.getByRole('heading', { name: 'Users' })).toBeTruthy();
        });
    });

    it('should render filter buttons', async () => {
        renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /All Fields/ })).toBeTruthy();
            expect(screen.getByRole('button', { name: /By Name/ })).toBeTruthy();
            expect(screen.getByRole('button', { name: /By City/ })).toBeTruthy();
        });
    });

    it('should render search input', async () => {
        renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(screen.getByPlaceholderText(/Search by name/)).toBeTruthy();
        });
    });

    it('should render add user button', async () => {
        renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(screen.getByRole('link', { name: /Add New User/ })).toBeTruthy();
        });
    });

    it('should load and display addresses', async () => {
        renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(screen.getByText('John Doe')).toBeTruthy();
        });
    });

    it('should display users label', async () => {
        renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(screen.getByText('users')).toBeTruthy();
        });
    });

    it('should have filter card', async () => {
        const { container } = renderWithProviders(<UsersPage />);

        await waitFor(() => {
            expect(container.querySelector('.card')).toBeTruthy();
        });
    });
});
