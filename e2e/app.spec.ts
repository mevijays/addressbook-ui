import { test, expect } from '@playwright/test';

test.describe('Address Book E2E Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('should display home page with header and footer', async ({ page }) => {
        await expect(page.locator('header')).toBeVisible();
        await expect(page.locator('footer')).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Address Book' })).toBeVisible();
    });

    test('should toggle dark mode', async ({ page }) => {
        const toggleButton = page.getByLabel('Toggle theme');
        await expect(toggleButton).toBeVisible();

        // Get initial state
        const initialHasDark = await page.evaluate(() =>
            document.documentElement.classList.contains('dark')
        );

        // Click toggle
        await toggleButton.click();

        // Verify theme changed
        const afterClickHasDark = await page.evaluate(() =>
            document.documentElement.classList.contains('dark')
        );
        expect(afterClickHasDark).not.toBe(initialHasDark);
    });

    test('should navigate to add address page', async ({ page }) => {
        await page.getByRole('link', { name: /Add Address/i }).first().click();
        await expect(page).toHaveURL('/add');
        await expect(page.getByText('Add New Address')).toBeVisible();
    });

    test('should navigate to users page', async ({ page }) => {
        await page.getByRole('link', { name: /Users/i }).first().click();
        await expect(page).toHaveURL('/users');
        await expect(page.getByRole('heading', { name: 'Users' })).toBeVisible();
    });

    test('should display add address form with all fields', async ({ page }) => {
        await page.goto('/add');

        await expect(page.getByLabel('First Name')).toBeVisible();
        await expect(page.getByLabel('Last Name')).toBeVisible();
        await expect(page.getByLabel('Email')).toBeVisible();
        await expect(page.getByLabel('Phone')).toBeVisible();
        await expect(page.getByLabel('Street Address')).toBeVisible();
        await expect(page.getByLabel('City')).toBeVisible();
        await expect(page.getByLabel('State')).toBeVisible();
        await expect(page.getByLabel('Zip Code')).toBeVisible();
        await expect(page.getByLabel('Country')).toBeVisible();
    });

    test('should validate form on submit', async ({ page }) => {
        await page.goto('/add');

        await page.getByRole('button', { name: /Add Address/i }).click();

        await expect(page.getByText('First name is required')).toBeVisible();
    });

    test('should display search filters on users page', async ({ page }) => {
        await page.goto('/users');

        await expect(page.getByRole('button', { name: /All Fields/i })).toBeVisible();
        await expect(page.getByRole('button', { name: /By Name/i })).toBeVisible();
        await expect(page.getByRole('button', { name: /By City/i })).toBeVisible();
    });

    test('should show table or empty state on users page', async ({ page }) => {
        await page.goto('/users');

        // Wait for loading to finish and check for table or empty state
        await page.waitForTimeout(1000);
        const tableVisible = await page.locator('table').isVisible();
        const emptyStateVisible = await page.getByText('No addresses found').isVisible().catch(() => false);

        expect(tableVisible || emptyStateVisible).toBe(true);
    });

    test('should navigate back home from add page', async ({ page }) => {
        await page.goto('/add');
        await page.getByRole('link', { name: /Home/i }).first().click();

        await expect(page).toHaveURL('/');
    });

    test('should have responsive navigation on mobile', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto('/');

        // Mobile navigation should be visible - use specific mobile nav selector
        await expect(page.locator('nav.md\\:hidden')).toBeVisible();
    });

    test('should display features section on home page', async ({ page }) => {
        await expect(page.getByText('Features')).toBeVisible();
        await expect(page.getByText('Quick Search')).toBeVisible();
        await expect(page.getByText('Easy Editing')).toBeVisible();
        await expect(page.getByText('Dark Mode')).toBeVisible();
    });

    test('should have quick action cards on home page', async ({ page }) => {
        await expect(page.getByRole('link', { name: /View Users/i })).toBeVisible();
        await expect(page.getByRole('link', { name: /Add Address/i }).first()).toBeVisible();
    });
});
