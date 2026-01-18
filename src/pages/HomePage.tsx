import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
    return (
        <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                    <span className="text-5xl">📇</span>
                </div>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Address Book
                </h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                    Manage all your contacts in one place. Add, edit, search and organize your address book with ease.
                </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                <Link
                    to="/users"
                    className="card p-8 hover:shadow-xl transition-all group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                            👥
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                View Users
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Browse and search all contacts
                            </p>
                        </div>
                    </div>
                </Link>

                <Link
                    to="/add"
                    className="card p-8 hover:shadow-xl transition-all group"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                            ➕
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Add Address
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Create a new contact entry
                            </p>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Features Section */}
            <div className="mt-12 py-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
                    Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-xl">
                            🔍
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Quick Search</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Find contacts by name, email, or location
                        </p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-xl">
                            ✏️
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Easy Editing</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Update contact information with ease
                        </p>
                    </div>
                    <div className="text-center p-6">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-xl">
                            🌙
                        </div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Dark Mode</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Comfortable viewing in any lighting
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
