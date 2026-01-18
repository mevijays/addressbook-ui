import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import AddAddressPage from '../../pages/AddAddressPage';

// Mock the address service
jest.mock('../../services/addressService', () => ({
    __esModule: true,
    default: {
        create: jest.fn().mockResolvedValue({ id: 1 }),
    },
}));

const renderWithProviders = () => {
    return render(
        <ThemeProvider>
            <MemoryRouter>
                <AddAddressPage />
            </MemoryRouter>
        </ThemeProvider>
    );
};

describe('AddAddressPage', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render page title', () => {
        renderWithProviders();

        expect(screen.getByText('Add New Address')).toBeTruthy();
        expect(screen.getByText(/Fill in the details/)).toBeTruthy();
    });

    it('should render address form', () => {
        renderWithProviders();

        expect(screen.getByLabelText('First Name')).toBeTruthy();
        expect(screen.getByLabelText('Last Name')).toBeTruthy();
        expect(screen.getByLabelText('Email')).toBeTruthy();
    });

    it('should render submit button with correct label', () => {
        renderWithProviders();

        expect(screen.getByRole('button', { name: 'Add Address' })).toBeTruthy();
    });

    it('should render all form fields', () => {
        renderWithProviders();

        expect(screen.getByLabelText('Phone')).toBeTruthy();
        expect(screen.getByLabelText('Street Address')).toBeTruthy();
        expect(screen.getByLabelText('City')).toBeTruthy();
        expect(screen.getByLabelText('State')).toBeTruthy();
        expect(screen.getByLabelText('Zip Code')).toBeTruthy();
        expect(screen.getByLabelText('Country')).toBeTruthy();
    });

    it('should render card container', () => {
        const { container } = renderWithProviders();

        expect(container.querySelector('.card')).toBeTruthy();
    });
});
