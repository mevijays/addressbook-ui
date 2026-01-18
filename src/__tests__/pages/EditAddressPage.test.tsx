import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import EditAddressPage from '../../pages/EditAddressPage';

// Mock the address service
const mockGetById = jest.fn().mockResolvedValue({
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
});

jest.mock('../../services/addressService', () => ({
    __esModule: true,
    default: {
        getById: (...args: unknown[]) => mockGetById(...args),
        update: jest.fn().mockResolvedValue({ id: 1 }),
    },
}));

const renderWithProviders = () => {
    return render(
        <ThemeProvider>
            <MemoryRouter initialEntries={['/edit/1']}>
                <Routes>
                    <Route path="/edit/:id" element={<EditAddressPage />} />
                </Routes>
            </MemoryRouter>
        </ThemeProvider>
    );
};

describe('EditAddressPage', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        mockGetById.mockResolvedValue({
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
        });
    });

    it('should render page title', async () => {
        renderWithProviders();

        await waitFor(() => {
            expect(screen.getByText('Edit Address')).toBeTruthy();
        });
    });

    it('should render edit form', async () => {
        renderWithProviders();

        await waitFor(() => {
            expect(screen.getByLabelText('First Name')).toBeTruthy();
        });
    });

    it('should load address data', async () => {
        renderWithProviders();

        await waitFor(() => {
            expect(screen.getByDisplayValue('John')).toBeTruthy();
            expect(screen.getByDisplayValue('Doe')).toBeTruthy();
        });
    });

    it('should render update button', async () => {
        renderWithProviders();

        await waitFor(() => {
            expect(screen.getByRole('button', { name: 'Update Address' })).toBeTruthy();
        });
    });

    it('should call getById with correct id', async () => {
        renderWithProviders();

        await waitFor(() => {
            expect(mockGetById).toHaveBeenCalledWith(1);
        });
    });
});
