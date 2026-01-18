import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { AddressFormData, Address } from '../types/address';
import addressService from '../services/addressService';
import { AddressForm } from '../components/Address';

const EditAddressPage: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [address, setAddress] = useState<Address | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAddress = async () => {
            if (!id) return;
            try {
                setIsLoading(true);
                const data = await addressService.getById(parseInt(id, 10));
                setAddress(data);
            } catch (err) {
                console.error('Error fetching address:', err);
                setError('Failed to load address. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchAddress();
    }, [id]);

    const handleSubmit = async (data: AddressFormData) => {
        if (!id) return;
        try {
            setIsSaving(true);
            setError(null);
            await addressService.update(parseInt(id, 10), data);
            navigate('/');
        } catch (err) {
            console.error('Error updating address:', err);
            setError('Failed to update address. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    if (!address && !isLoading) {
        return (
            <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <span className="text-3xl">❌</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Address Not Found
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                    The address you're looking for doesn't exist.
                </p>
                <button onClick={() => navigate('/')} className="btn btn-primary">
                    Go Back Home
                </button>
            </div>
        );
    }

    const initialData: AddressFormData = address
        ? {
            firstName: address.firstName,
            lastName: address.lastName,
            email: address.email,
            phone: address.phone,
            street: address.street,
            city: address.city,
            state: address.state,
            zipCode: address.zipCode,
            country: address.country,
        }
        : {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
        };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Edit Address
                </h1>
                <p className="mt-1 text-gray-500 dark:text-gray-400">
                    Update the contact information below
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
                    initialData={initialData}
                    onSubmit={handleSubmit}
                    submitLabel="Update Address"
                    isLoading={isSaving}
                />
            </div>
        </div>
    );
};

export default EditAddressPage;
