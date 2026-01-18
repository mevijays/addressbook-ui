import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ThemeProvider, useTheme } from '../../context/ThemeContext';
import React from 'react';

// Test component that uses the theme
const TestComponent: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <div>
            <span data-testid="theme-value">{theme}</span>
            <button onClick={toggleTheme} data-testid="toggle-btn">
                Toggle
            </button>
        </div>
    );
};

describe('ThemeContext Integration Tests', () => {
    beforeEach(() => {
        // Clear localStorage before each test
        localStorage.clear();
        // Reset document classes
        document.documentElement.classList.remove('dark', 'light');
    });

    it('should integrate theme changes with DOM', async () => {
        render(
            <ThemeProvider>
                <TestComponent />
            </ThemeProvider>
        );

        const toggleBtn = screen.getByTestId('toggle-btn');

        // Toggle theme
        await act(async () => {
            fireEvent.click(toggleBtn);
        });

        // DOM should reflect the theme change
        expect(
            document.documentElement.classList.contains('dark') ||
            document.documentElement.classList.contains('light')
        ).toBe(true);
    });

    it('should toggle between light and dark themes', async () => {
        render(
            <ThemeProvider>
                <TestComponent />
            </ThemeProvider>
        );

        const toggleBtn = screen.getByTestId('toggle-btn');
        const themeValue = screen.getByTestId('theme-value');

        const initialTheme = themeValue.textContent;

        // Toggle theme
        await act(async () => {
            fireEvent.click(toggleBtn);
        });

        const newTheme = themeValue.textContent;
        expect(newTheme).not.toBe(initialTheme);
    });
});
