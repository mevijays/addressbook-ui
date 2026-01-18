import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../../context/ThemeContext';
import AddressForm from '../../components/Address/AddressForm';

const renderWithProviders = (component: React.ReactElement) => {
    return render(
        <ThemeProvider>
            <BrowserRouter>{component}</BrowserRouter>
        </ThemeProvider>
    );
};

describe('AddressForm', () => {
    const mockOnSubmit = jest.fn().mockResolvedValue(undefined);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should render all form fields', () => {
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" />
        );

        expect(screen.getByLabelText('First Name')).toBeTruthy();
        expect(screen.getByLabelText('Last Name')).toBeTruthy();
        expect(screen.getByLabelText('Email')).toBeTruthy();
        expect(screen.getByLabelText('Phone')).toBeTruthy();
        expect(screen.getByLabelText('Street Address')).toBeTruthy();
        expect(screen.getByLabelText('City')).toBeTruthy();
        expect(screen.getByLabelText('State')).toBeTruthy();
        expect(screen.getByLabelText('Zip Code')).toBeTruthy();
        expect(screen.getByLabelText('Country')).toBeTruthy();
    });

    it('should show validation errors for empty fields', async () => {
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" />
        );

        const submitButton = screen.getByRole('button', { name: 'Add' });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText('First name is required')).toBeTruthy();
        });
        expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it('should submit form with valid data', async () => {
        const user = userEvent.setup();
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" />
        );

        await user.type(screen.getByLabelText('First Name'), 'John');
        await user.type(screen.getByLabelText('Last Name'), 'Doe');
        await user.type(screen.getByLabelText('Email'), 'john@example.com');
        await user.type(screen.getByLabelText('Phone'), '555-1234');
        await user.type(screen.getByLabelText('Street Address'), '123 Main St');
        await user.type(screen.getByLabelText('City'), 'New York');
        await user.type(screen.getByLabelText('State'), 'NY');
        await user.type(screen.getByLabelText('Zip Code'), '10001');
        await user.type(screen.getByLabelText('Country'), 'USA');

        const submitButton = screen.getByRole('button', { name: 'Add' });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(mockOnSubmit).toHaveBeenCalledWith({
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
    });

    it('should show loading state during submission', () => {
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" isLoading={true} />
        );

        expect(screen.getByText('Saving...')).toBeTruthy();
    });

    it('should populate initial data', () => {
        const initialData = {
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

        renderWithProviders(
            <AddressForm
                onSubmit={mockOnSubmit}
                submitLabel="Update"
                initialData={initialData}
            />
        );

        expect(screen.getByDisplayValue('John')).toBeTruthy();
        expect(screen.getByDisplayValue('Doe')).toBeTruthy();
        expect(screen.getByDisplayValue('john@example.com')).toBeTruthy();
    });

    it('should clear validation error on input change', async () => {
        const user = userEvent.setup();
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" />
        );

        const submitButton = screen.getByRole('button', { name: 'Add' });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText('First name is required')).toBeTruthy();
        });

        await user.type(screen.getByLabelText('First Name'), 'John');

        await waitFor(() => {
            expect(screen.queryByText('First name is required')).toBeNull();
        });
    });

    it('should render submit and cancel buttons', () => {
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" />
        );

        expect(screen.getByRole('button', { name: 'Add' })).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeTruthy();
    });

    it('should have correct input placeholders', () => {
        renderWithProviders(
            <AddressForm onSubmit={mockOnSubmit} submitLabel="Add" />
        );

        expect(screen.getByPlaceholderText('John')).toBeTruthy();
        expect(screen.getByPlaceholderText('Doe')).toBeTruthy();
        expect(screen.getByPlaceholderText('john@example.com')).toBeTruthy();
    });
});
