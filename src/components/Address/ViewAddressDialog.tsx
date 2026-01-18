import React from 'react';
import type { Address } from '../../types/address';

interface ViewAddressDialogProps {
    isOpen: boolean;
    onClose: () => void;
    address: Address | null;
    isLoading?: boolean;
}

const ViewAddressDialog: React.FC<ViewAddressDialogProps> = ({
    isOpen,
    onClose,
    address,
    isLoading = false,
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />
            <div className="flex min-h-full items-center justify-center p-4">
                <div className="relative w-full max-w-lg transform overflow-hidden rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl transition-all animate-slide-up">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Contact Details
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
                        >
                            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center items-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
                        </div>
                    ) : address ? (
                        <div className="space-y-6">
                            {/* Avatar and Name */}
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-xl font-bold">
                                    {address.firstName.charAt(0)}{address.lastName.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        {address.firstName} {address.lastName}
                                    </h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Contact ID: {address.id}</p>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="grid grid-cols-1 gap-4">
                                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                    <span className="text-xl">📧</span>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Email</p>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{address.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                    <span className="text-xl">📱</span>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Phone</p>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{address.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                    <span className="text-xl">🏠</span>
                                    <div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Street Address</p>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{address.street}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                        <span className="text-xl">🏙️</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">City</p>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{address.city}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                        <span className="text-xl">📍</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">State</p>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{address.state}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                        <span className="text-xl">📮</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Zip Code</p>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{address.zipCode}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                                        <span className="text-xl">🌍</span>
                                        <div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Country</p>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{address.country}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Close Button */}
                            <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
                                <button
                                    onClick={onClose}
                                    className="btn btn-primary"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-gray-500 dark:text-gray-400">No address data available</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ViewAddressDialog;
