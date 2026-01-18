import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AddressFormData } from '../types/address';
import addressService from '../services/addressService';
import { AddressForm } from '../components/Address';

const AddAddressPage: React.FC = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (data: AddressFormData) => {
        try {
            setIsLoading(true);
            setError(null);
            await addressService.create(data);
            navigate('/');
        } catch (err) {
            console.error('Error creating address:', err);
            setError('Failed to create address. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Add New Address
                </h1>
                <p className="mt-1 text-gray-500 dark:text-gray-400">
                    Fill in the details below to add a new contact
                </p>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-center gap-3">
                    <span className="text-red-500">⚠️</span>
                    <p className="text-red-700 dark:text-red-300">{error}</p>
                </div>
            )}

            {/* Form Card */}
            <div className="card p-8">
                <AddressForm
                    onSubmit={handleSubmit}
                    submitLabel="Add Address"
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
};

export default AddAddressPage;
