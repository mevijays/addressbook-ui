import { renderHook, act } from '@testing-library/react';
import { ThemeProvider, useTheme } from '../../context/ThemeContext';

describe('ThemeContext', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        (window.localStorage.getItem as jest.Mock).mockReturnValue(null);
    });

    describe('ThemeProvider', () => {
        it('should provide default light theme', () => {
            const { result } = renderHook(() => useTheme(), {
                wrapper: ThemeProvider,
            });
            expect(result.current.theme).toBe('light');
        });

        it('should toggle theme from light to dark', () => {
            const { result } = renderHook(() => useTheme(), {
                wrapper: ThemeProvider,
            });

            act(() => {
                result.current.toggleTheme();
            });

            expect(result.current.theme).toBe('dark');
        });

        it('should toggle theme from dark to light', () => {
            const { result } = renderHook(() => useTheme(), {
                wrapper: ThemeProvider,
            });

            act(() => {
                result.current.toggleTheme();
            });
            act(() => {
                result.current.toggleTheme();
            });

            expect(result.current.theme).toBe('light');
        });

        it('should set theme directly', () => {
            const { result } = renderHook(() => useTheme(), {
                wrapper: ThemeProvider,
            });

            act(() => {
                result.current.setTheme('dark');
            });

            expect(result.current.theme).toBe('dark');
        });

        it('should persist theme to localStorage', () => {
            const { result } = renderHook(() => useTheme(), {
                wrapper: ThemeProvider,
            });

            act(() => {
                result.current.setTheme('dark');
            });

            expect(window.localStorage.setItem).toHaveBeenCalledWith('theme', 'dark');
        });

        it('should load theme from localStorage', () => {
            (window.localStorage.getItem as jest.Mock).mockReturnValue('dark');

            const { result } = renderHook(() => useTheme(), {
                wrapper: ThemeProvider,
            });

            expect(result.current.theme).toBe('dark');
        });
    });

    describe('useTheme', () => {
        it('should throw error when used outside ThemeProvider', () => {
            expect(() => {
                renderHook(() => useTheme());
            }).toThrow('useTheme must be used within a ThemeProvider');
        });
    });
});
