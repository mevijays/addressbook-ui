import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import App from '../App';

// Need to mock the pages to avoid service calls
jest.mock('../services/addressService', () => ({
    __esModule: true,
    default: {
        getAll: jest.fn().mockResolvedValue([]),
        getById: jest.fn().mockResolvedValue({}),
        create: jest.fn().mockResolvedValue({}),
        update: jest.fn().mockResolvedValue({}),
        delete: jest.fn().mockResolvedValue(undefined),
    },
}));

describe('App', () => {
    it('should render without crashing', () => {
        render(<App />);

        // App should render
        expect(document.body).toBeTruthy();
    });

    it('should render ThemeProvider and Router', () => {
        const { container } = render(<App />);

        expect(container.querySelector('header')).toBeTruthy();
    });
});
