import React from 'react';
import type { Address } from '../../types/address';
import { Link } from 'react-router-dom';

interface AddressTableProps {
    addresses: Address[];
    onDelete: (id: number) => void;
    onView?: (id: number) => void;
    isLoading?: boolean;
}

const AddressTable: React.FC<AddressTableProps> = ({ addresses, onDelete, onView, isLoading }) => {
    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    if (addresses.length === 0) {
        return (
            <div className="text-center py-12 animate-fade-in">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                    <span className="text-3xl">📭</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">No addresses found</h3>
                <p className="mt-1 text-gray-500 dark:text-gray-400">Get started by adding a new address.</p>
                <Link to="/add" className="btn btn-primary mt-4">
                    Add Address
                </Link>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 animate-fade-in">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                                Email
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                                Phone
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                                City
                            </th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                        {addresses.map((address) => (
                            <tr key={address.id} className="table-row-hover">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-medium">
                                            {address.firstName.charAt(0)}{address.lastName.charAt(0)}
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                {address.firstName} {address.lastName}
                                            </div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                                {address.street}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="text-sm text-gray-600 dark:text-gray-300">{address.email}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="text-sm text-gray-600 dark:text-gray-300">{address.phone}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-300">
                                        {address.city}, {address.state}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                    <div className="flex items-center justify-end space-x-2">
                                        {onView && (
                                            <button
                                                onClick={() => onView(address.id)}
                                                className="btn btn-ghost text-xs px-3 py-1.5 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30"
                                            >
                                                👁️ View
                                            </button>
                                        )}
                                        <Link
                                            to={`/edit/${address.id}`}
                                            className="btn btn-ghost text-xs px-3 py-1.5"
                                        >
                                            ✏️ Edit
                                        </Link>
                                        <button
                                            onClick={() => onDelete(address.id)}
                                            className="btn btn-ghost text-xs px-3 py-1.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AddressTable;
