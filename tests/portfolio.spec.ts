import { expect, test } from '@playwright/test';

test('renders verified portfolio content and working links', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/MAZOUZ AHMED THABET/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /AI and Data Science/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-portfolio\.jpg$/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Building data-efficient AI');
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('img:not([alt])')).toHaveCount(0);

  const primaryNavigation = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(primaryNavigation.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#projects');
  const internalTargets = await page.locator('a[href^="#"]').evaluateAll((links) =>
    [...new Set(links.map((link) => link.getAttribute('href')).filter((href): href is string => Boolean(href)))],
  );
  for (const target of internalTargets) {
    await expect(page.locator(target)).toHaveCount(1);
  }

  const projectTitles = [
    'Cross-Domain Crop Classification',
    'Arabic Speech & Summarization',
    'Reinforcement Learning for Drone Delivery',
  ];
  for (const title of projectTitles) {
    await expect(page.getByRole('heading', { level: 3, name: title })).toBeAttached();
  }

  await expect(page.getByRole('link', { name: /Cross-Domain Crop Classification repository/ })).toHaveAttribute(
    'href',
    'https://github.com/Thabetahmed/FDA-Swin-Crop-Classification-and-Domain-Adaption',
  );
  await expect(page.getByRole('link', { name: /Arabic Speech & Summarization repository/ })).toHaveAttribute(
    'href',
    'https://github.com/Thabetahmed/arabic-ASR-Summerization',
  );
  await expect(page.getByRole('link', { name: /Reinforcement Learning for Drone Delivery repository/ })).toHaveAttribute(
    'href',
    'https://github.com/YXlh-64/RL-for-Drones-Delivery',
  );
  await expect(page.getByRole('link', { name: 'Email', exact: true }).first()).toHaveAttribute(
    'href',
    'mailto:ahmed.mazouz@ensia.edu.dz',
  );
  await expect(page.getByRole('link', { name: /Phone/ })).toHaveAttribute('href', 'tel:+213562012836');

  const socialLinks = page.getByRole('group', { name: 'Social links' });
  await expect(socialLinks.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/Thabetahmed',
  );
  await expect(socialLinks.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ahmed-thebat-mazouz',
  );
  await expect(socialLinks.getByRole('link', { name: /Email/ })).toHaveAttribute(
    'href',
    'mailto:ahmed.mazouz@ensia.edu.dz',
  );

  const cvResponse = await page.request.get('/Ahmed_Thebat_Mazouz_CV.pdf');
  expect(cvResponse.ok()).toBe(true);
  expect(cvResponse.headers()['content-type']).toContain('application/pdf');
  const portraitResponse = await page.request.get('/assets/ahmed-portrait.webp');
  expect(portraitResponse.ok()).toBe(true);
  expect(portraitResponse.headers()['content-type']).toContain('image/webp');

  const faviconResponse = await page.request.get('/favicon.svg');
  expect(faviconResponse.ok()).toBe(true);
  expect(faviconResponse.headers()['content-type']).toContain('image/svg+xml');

  const robotsResponse = await page.request.get('/robots.txt');
  expect(robotsResponse.ok()).toBe(true);
  expect(await robotsResponse.text()).toContain('Allow: /');

  for (const imagePath of [
    '/assets/projects/crop-classification-v2.webp',
    '/assets/projects/arabic-asr-v2.webp',
    '/assets/projects/drone-delivery-v2.webp',
    '/assets/og-portfolio.jpg',
  ]) {
    const imageResponse = await page.request.get(imagePath);
    expect(imageResponse.ok()).toBe(true);
    expect(imageResponse.headers()['content-type']).toMatch(/image\/(webp|jpeg)/);
  }

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: /Download MAZOUZ AHMED THABET's CV/ }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('MAZOUZ_AHMED_THABET_CV.pdf');
});

test('mobile navigation is keyboard accessible and anchors work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).not.toBeInViewport();
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();

  const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('aria-hidden', 'true');
  await menuButton.focus();
  await expect(menuButton).toBeFocused();
  await menuButton.press('Enter');
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('aria-hidden', 'false');

  const mobileNavigation = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(mobileNavigation.getByRole('link')).toHaveCount(5);
  for (const label of ['About', 'Work', 'Journey', 'Skills', 'Contact']) {
    await expect(mobileNavigation.getByRole('link', { name: label })).toBeInViewport();
  }
  await mobileNavigation.getByRole('link', { name: 'Skills' }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Tools for the full AI lifecycle.' })).toBeVisible();

  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
  await expect(page.locator('#mobile-navigation')).toHaveAttribute('aria-hidden', 'true');
});

for (const viewport of [
  { name: 'desktop', width: 1440, height: 1100 },
  { name: 'tablet', width: 820, height: 1050 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`${viewport.name} layout has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await expect(page.locator('body')).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  });
}

test('@visual captures responsive visual references', async ({ page }) => {
  test.setTimeout(60_000);
  const sectionHeadings = [
    'Curious about hard problems. Practical about impact.',
    'Featured projects',
    'Experience, education & community',
    'Tools for the full AI lifecycle.',
    "Let's build something useful.",
  ];

  for (const viewport of [
    { name: 'desktop', width: 1440, height: 1100 },
    { name: 'tablet', width: 820, height: 1050 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    for (const heading of sectionHeadings) {
      const sectionHeading = page.getByRole('heading', { level: 2, name: heading });
      await sectionHeading.scrollIntoViewIfNeeded();
      await expect(sectionHeading).toBeVisible();
    }
    const reveals = page.locator('.reveal');
    await expect(reveals).not.toHaveCount(0);
    const revealCount = await reveals.count();
    for (let index = 0; index < revealCount; index += 1) {
      const reveal = reveals.nth(index);
      await reveal.scrollIntoViewIfNeeded();
      await expect(reveal).toHaveClass(/reveal--visible/);
    }
    await page.locator('#top').scrollIntoViewIfNeeded();
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.screenshot({ path: `test-results/${viewport.name}-full.png`, fullPage: true });
  }
});
