import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import AddressTable from '../../components/Address/AddressTable';
import type { Address } from '../../types/address';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

const mockAddresses: Address[] = [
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
    {
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        phone: '555-5678',
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA',
    },
];

describe('AddressTable', () => {
    const mockOnDelete = jest.fn();
    const mockOnView = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render addresses in table', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} />
        );

        expect(screen.getByText('John Doe')).toBeTruthy();
        expect(screen.getByText('Jane Smith')).toBeTruthy();
        expect(screen.getByText('john@example.com')).toBeTruthy();
        expect(screen.getByText('jane@example.com')).toBeTruthy();
    });

    it('should show empty state when no addresses', () => {
        renderWithProviders(
            <AddressTable addresses={[]} onDelete={mockOnDelete} />
        );

        expect(screen.getByText('No addresses found')).toBeTruthy();
        expect(screen.getByText('Add Address')).toBeTruthy();
    });

    it('should show loading spinner when loading', () => {
        renderWithProviders(
            <AddressTable addresses={[]} onDelete={mockOnDelete} isLoading={true} />
        );

        expect(document.querySelector('.animate-spin')).toBeTruthy();
    });

    it('should call onDelete when delete button clicked', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} />
        );

        const deleteButtons = screen.getAllByText(/Delete/);
        fireEvent.click(deleteButtons[0]);
        expect(mockOnDelete).toHaveBeenCalledWith(1);
    });

    it('should render edit links', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} />
        );

        const editLinks = screen.getAllByText(/Edit/);
        expect(editLinks.length).toBe(2);
    });

    it('should display city and state badges', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} />
        );

        expect(screen.getByText('New York, NY')).toBeTruthy();
        expect(screen.getByText('Los Angeles, CA')).toBeTruthy();
    });

    it('should display initials avatar', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} />
        );

        expect(screen.getByText('JD')).toBeTruthy();
        expect(screen.getByText('JS')).toBeTruthy();
    });

    it('should render view button when onView is provided', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} onView={mockOnView} />
        );

        const viewButtons = screen.getAllByText(/View/);
        expect(viewButtons.length).toBe(2);
    });

    it('should call onView when view button clicked', () => {
        renderWithProviders(
            <AddressTable addresses={mockAddresses} onDelete={mockOnDelete} onView={mockOnView} />
        );

        const viewButtons = screen.getAllByText(/View/);
        fireEvent.click(viewButtons[0]);
        expect(mockOnView).toHaveBeenCalledWith(1);
    });
});
