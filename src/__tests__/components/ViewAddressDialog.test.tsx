import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../context/ThemeContext';
import ViewAddressDialog from '../../components/Address/ViewAddressDialog';
import type { Address } from '../../types/address';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>{component}</ThemeProvider>
    );
};

const mockAddress: Address = {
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
};

describe('ViewAddressDialog', () => {
    const mockOnClose = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should not render when closed', () => {
        const { container } = renderWithProviders(
            <ViewAddressDialog
                isOpen={false}
                onClose={mockOnClose}
                address={mockAddress}
            />
        );

        expect(container.innerHTML).toBe('');
    });

    it('should render address details when open', () => {
        renderWithProviders(
            <ViewAddressDialog
                isOpen={true}
                onClose={mockOnClose}
                address={mockAddress}
            />
        );

        expect(screen.getByText('Contact Details')).toBeTruthy();
        expect(screen.getByText('John Doe')).toBeTruthy();
        expect(screen.getByText('john@example.com')).toBeTruthy();
        expect(screen.getByText('555-1234')).toBeTruthy();
        expect(screen.getByText('123 Main St')).toBeTruthy();
        expect(screen.getByText('New York')).toBeTruthy();
        expect(screen.getByText('NY')).toBeTruthy();
        expect(screen.getByText('10001')).toBeTruthy();
        expect(screen.getByText('USA')).toBeTruthy();
    });

    it('should show loading spinner when loading', () => {
        renderWithProviders(
            <ViewAddressDialog
                isOpen={true}
                onClose={mockOnClose}
                address={null}
                isLoading={true}
            />
        );

        expect(document.querySelector('.animate-spin')).toBeTruthy();
    });

    it('should call onClose when close button clicked', () => {
        renderWithProviders(
            <ViewAddressDialog
                isOpen={true}
                onClose={mockOnClose}
                address={mockAddress}
            />
        );

        const closeButton = screen.getByText('Close');
        fireEvent.click(closeButton);
        expect(mockOnClose).toHaveBeenCalled();
    });

    it('should call onClose when backdrop clicked', () => {
        renderWithProviders(
            <ViewAddressDialog
                isOpen={true}
                onClose={mockOnClose}
                address={mockAddress}
            />
        );

        const backdrop = document.querySelector('.backdrop-blur-sm');
        if (backdrop) {
            fireEvent.click(backdrop);
            expect(mockOnClose).toHaveBeenCalled();
        }
    });

    it('should display no data message when address is null', () => {
        renderWithProviders(
            <ViewAddressDialog
                isOpen={true}
                onClose={mockOnClose}
                address={null}
            />
        );

        expect(screen.getByText('No address data available')).toBeTruthy();
    });

    it('should display initials avatar', () => {
        renderWithProviders(
            <ViewAddressDialog
                isOpen={true}
                onClose={mockOnClose}
                address={mockAddress}
            />
        );

        expect(screen.getByText('JD')).toBeTruthy();
    });
});
