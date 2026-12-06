import { test, expect } from '../../fixtures/mainPage';

// Демонстрационный тест, который падает НАМЕРЕННО — чтобы показать,
// что при падении сохраняются видео, скриншот и трейс.
// По умолчанию пропускается (в CI и при обычном `npm test`),
// запускается только через `npm run test:demo-fail`, который выставляет DEMO_FAIL=1.
test.describe('Демонстрация падения', () => {
  test.skip(!process.env.DEMO_FAIL, 'Демо-тест запускается только через npm run test:demo-fail');

  test('@demo Намеренно падающий тест: неверный заголовок страницы', async ({ mainPage, page }) => {
    await test.step('Переключаем тему, чтобы на видео были видны действия', async () => {
      await mainPage.clickSwitchLightModeIcon();
    });

    await test.step('Переходим в раздел Docs', async () => {
      await page.getByRole('link', { name: 'Docs', exact: true }).click();
      await expect(page).toHaveURL(/\/docs\/intro/);
    });

    await test.step('Проверяем заголовок с заведомо неверным ожиданием', async () => {
      // Реальный заголовок — "Installation"; ожидание специально неверное
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Установка');
    });
  });
});
