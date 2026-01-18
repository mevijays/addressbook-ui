import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import type { Address } from '../types/address';
import addressService from '../services/addressService';
import { AddressTable, DeleteDialog, ViewAddressDialog } from '../components/Address';

type SearchType = 'all' | 'name' | 'city';

const UsersPage: React.FC = () => {
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [filteredAddresses, setFilteredAddresses] = useState<Address[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchType, setSearchType] = useState<SearchType>('all');
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [viewAddress, setViewAddress] = useState<Address | null>(null);
    const [isViewLoading, setIsViewLoading] = useState(false);
    const [isViewOpen, setIsViewOpen] = useState(false);

    const fetchAddresses = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await addressService.getAll();
            setAddresses(data);
            setFilteredAddresses(data);
        } catch (err) {
            setError('Failed to load users. Please try again later.');
            console.error('Error fetching addresses:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAddresses();
    }, [fetchAddresses]);

    // Local filtering
    useEffect(() => {
        if (searchTerm.trim() === '') {
            setFilteredAddresses(addresses);
        } else {
            const term = searchTerm.toLowerCase();
            const filtered = addresses.filter((addr) => {
                switch (searchType) {
                    case 'name':
                        return (
                            addr.firstName.toLowerCase().includes(term) ||
                            addr.lastName.toLowerCase().includes(term)
                        );
                    case 'city':
                        return addr.city.toLowerCase().includes(term);
                    default:
                        return (
                            addr.firstName.toLowerCase().includes(term) ||
                            addr.lastName.toLowerCase().includes(term) ||
                            addr.email.toLowerCase().includes(term) ||
                            addr.city.toLowerCase().includes(term) ||
                            addr.state.toLowerCase().includes(term)
                        );
                }
            });
            setFilteredAddresses(filtered);
        }
    }, [searchTerm, searchType, addresses]);

    const handleDelete = async () => {
        if (deleteId === null) return;
        try {
            setIsDeleting(true);
            await addressService.delete(deleteId);
            setAddresses((prev) => prev.filter((addr) => addr.id !== deleteId));
            setDeleteId(null);
        } catch (err) {
            console.error('Error deleting address:', err);
            setError('Failed to delete user. Please try again.');
        } finally {
            setIsDeleting(false);
        }
    };

    const handleView = async (id: number) => {
        try {
            setIsViewLoading(true);
            setIsViewOpen(true);
            const address = await addressService.getById(id);
            setViewAddress(address);
        } catch (err) {
            console.error('Error fetching user details:', err);
            setError('Failed to load user details.');
            setIsViewOpen(false);
        } finally {
            setIsViewLoading(false);
        }
    };

    const handleCloseView = () => {
        setIsViewOpen(false);
        setViewAddress(null);
    };

    const searchTypes: { value: SearchType; label: string; icon: string }[] = [
        { value: 'all', label: 'All Fields', icon: '🔍' },
        { value: 'name', label: 'By Name', icon: '👤' },
        { value: 'city', label: 'By City', icon: '🏙️' },
    ];

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Users
                    </h1>
                    <p className="mt-1 text-gray-500 dark:text-gray-400">
                        Manage all your contacts in one place
                    </p>
                </div>
                <Link to="/add" className="btn btn-primary">
                    <span className="mr-2">➕</span>
                    Add New User
                </Link>
            </div>

            {/* Filter Bar */}
            <div className="card p-6">
                {/* Search Type Tabs */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {searchTypes.map((type) => (
                        <button
                            key={type.value}
                            onClick={() => setSearchType(type.value)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${searchType === type.value
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                        >
                            <span>{type.icon}</span>
                            {type.label}
                        </button>
                    ))}
                </div>

                {/* Search Input */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            🔍
                        </span>
                        <input
                            type="text"
                            placeholder={
                                searchType === 'name'
                                    ? 'Search by first or last name...'
                                    : searchType === 'city'
                                        ? 'Search by city...'
                                        : 'Search by name, email, city...'
                            }
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input pl-10"
                        />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="font-medium">{filteredAddresses.length}</span>
                        <span>of</span>
                        <span className="font-medium">{addresses.length}</span>
                        <span>users</span>
                    </div>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-center gap-3">
                    <span className="text-red-500">⚠️</span>
                    <p className="text-red-700 dark:text-red-300">{error}</p>
                    <button
                        onClick={fetchAddresses}
                        className="ml-auto btn btn-secondary text-sm"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Users Table */}
            <AddressTable
                addresses={filteredAddresses}
                onDelete={(id) => setDeleteId(id)}
                onView={handleView}
                isLoading={isLoading}
            />

            {/* View User Dialog */}
            <ViewAddressDialog
                isOpen={isViewOpen}
                onClose={handleCloseView}
                address={viewAddress}
                isLoading={isViewLoading}
            />

            {/* Delete Confirmation Dialog */}
            <DeleteDialog
                isOpen={deleteId !== null}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                title="Delete User"
                message="Are you sure you want to delete this user? This action cannot be undone."
                isLoading={isDeleting}
            />
        </div>
    );
};

export default UsersPage;
