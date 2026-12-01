const { test, expect } = require('@playwright/test');

test('the scores folder requires a password', async ({ page }) => {
  await page.goto('/zagros-daf-ensemble/');
  await page.getByRole('link', { name: 'Open the scores folder' }).click();

  await expect(page).toHaveURL(/^https:\/\/drive\.proton\.me\/urls\//);
  await expect(page.getByRole('heading', { name: 'This link is password protected' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('type', 'password');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
});
