import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                    {/* Logo and Description */}
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <span className="text-white text-sm font-bold">A</span>
                        </div>
                        <div>
                            <span className="font-semibold text-gray-800 dark:text-gray-200">Address Book</span>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Manage your contacts easily</p>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                        <a href="#" className="hover:text-primary-500 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-primary-500 transition-colors">Terms</a>
                        <a href="#" className="hover:text-primary-500 transition-colors">Help</a>
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        © {new Date().getFullYear()} Address Book. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
