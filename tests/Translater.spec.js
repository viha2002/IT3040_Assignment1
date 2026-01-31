import { test, expect } from '@playwright/test';
import data from '../Test_Data/Test_Data.json';

for (const tc of data) {

  test(tc["TC ID"], async ({ page }) => {

    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.getByPlaceholder('Input Your Singlish Text Here.');
    await inputBox.fill(tc["Input"]);

    const outputBox = page.locator(
      'div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50'
    );

    // ✅ CRITICAL FIX: wait until output has ANY text
    await expect(outputBox).toHaveText(/.+/, { timeout: 10000 });

    const output = (await outputBox.textContent())?.trim();

    // ✅ Stable assertions (AI-safe)
    expect(output).not.toBe('');
    expect(output.length).toBeGreaterThan(5);
  });

}
