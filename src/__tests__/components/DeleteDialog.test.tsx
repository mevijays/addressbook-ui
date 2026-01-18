import { render, screen, fireEvent } from '@testing-library/react';
import DeleteDialog from '../../components/Address/DeleteDialog';

describe('DeleteDialog', () => {
    const mockOnClose = jest.fn();
    const mockOnConfirm = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should not render when isOpen is false', () => {
        render(
            <DeleteDialog
                isOpen={false}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Item"
                message="Are you sure?"
            />
        );

        expect(screen.queryByText('Delete Item')).not.toBeInTheDocument();
    });

    it('should render when isOpen is true', () => {
        render(
            <DeleteDialog
                isOpen={true}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Address"
                message="Are you sure you want to delete?"
            />
        );

        expect(screen.getByText('Delete Address')).toBeInTheDocument();
        expect(screen.getByText('Are you sure you want to delete?')).toBeInTheDocument();
    });

    it('should call onClose when Cancel is clicked', () => {
        render(
            <DeleteDialog
                isOpen={true}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Item"
                message="Are you sure?"
            />
        );

        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(mockOnClose).toHaveBeenCalled();
    });

    it('should call onConfirm when Delete button is clicked', () => {
        render(
            <DeleteDialog
                isOpen={true}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Item"
                message="Are you sure?"
            />
        );

        fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
        expect(mockOnConfirm).toHaveBeenCalled();
    });

    it('should show loading state', () => {
        render(
            <DeleteDialog
                isOpen={true}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Item"
                message="Are you sure?"
                isLoading={true}
            />
        );

        expect(screen.getByText('Deleting...')).toBeInTheDocument();
    });

    it('should disable buttons when loading', () => {
        render(
            <DeleteDialog
                isOpen={true}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Item"
                message="Are you sure?"
                isLoading={true}
            />
        );

        expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Deleting...' })).toBeDisabled();
    });

    it('should call onClose when backdrop is clicked', () => {
        render(
            <DeleteDialog
                isOpen={true}
                onClose={mockOnClose}
                onConfirm={mockOnConfirm}
                title="Delete Item"
                message="Are you sure?"
            />
        );

        const backdrop = document.querySelector('.bg-black\\/50');
        if (backdrop) {
            fireEvent.click(backdrop);
        }
        expect(mockOnClose).toHaveBeenCalled();
    });
});
