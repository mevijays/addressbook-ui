import React, { useState, useEffect } from 'react';
import type { AddressFormData } from '../../types/address';
import { useNavigate } from 'react-router-dom';

interface AddressFormProps {
    initialData?: AddressFormData;
    onSubmit: (data: AddressFormData) => Promise<void>;
    submitLabel: string;
    isLoading?: boolean;
}

const defaultFormData: AddressFormData = {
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

const AddressForm: React.FC<AddressFormProps> = ({
    initialData,
    onSubmit,
    submitLabel,
    isLoading = false,
}) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<AddressFormData>(initialData || defaultFormData);
    const [errors, setErrors] = useState<Partial<Record<keyof AddressFormData, string>>>({});

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const validateForm = (): boolean => {
        const newErrors: Partial<Record<keyof AddressFormData, string>> = {};

        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.street.trim()) newErrors.street = 'Street is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state.trim()) newErrors.state = 'State is required';
        if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required';
        if (!formData.country.trim()) newErrors.country = 'Country is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof AddressFormData]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;
        await onSubmit(formData);
    };

    const inputFields: { name: keyof AddressFormData; label: string; type?: string; placeholder: string }[] = [
        { name: 'firstName', label: 'First Name', placeholder: 'John' },
        { name: 'lastName', label: 'Last Name', placeholder: 'Doe' },
        { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
        { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 123-4567' },
        { name: 'street', label: 'Street Address', placeholder: '123 Main St' },
        { name: 'city', label: 'City', placeholder: 'New York' },
        { name: 'state', label: 'State', placeholder: 'NY' },
        { name: 'zipCode', label: 'Zip Code', placeholder: '10001' },
        { name: 'country', label: 'Country', placeholder: 'USA' },
    ];

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {inputFields.map((field) => (
                    <div key={field.name} className={field.name === 'street' ? 'md:col-span-2' : ''}>
                        <label
                            htmlFor={field.name}
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                            {field.label}
                        </label>
                        <input
                            type={field.type || 'text'}
                            id={field.name}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            className={`input ${errors[field.name] ? 'border-red-500 focus:ring-red-500' : ''}`}
                        />
                        {errors[field.name] && (
                            <p className="mt-1 text-sm text-red-500">{errors[field.name]}</p>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="btn btn-secondary"
                    disabled={isLoading}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Saving...
                        </>
                    ) : (
                        submitLabel
                    )}
                </button>
            </div>
        </form>
    );
};

export default AddressForm;
