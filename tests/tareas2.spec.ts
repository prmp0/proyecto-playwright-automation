import { test, expect } from '@playwright/test';

test.describe('Pruebas E2E de la Lista de Tareas', () => {

  // --- PRUEBA 1: Añadir una tarea ---
  test('Debe permitir añadir una nueva tarea', async ({ page }) => {
    // 1. Navegar a la página web
    await page.goto('https://demo.playwright.dev/todomvc/');

    // 2. Buen Locator: Buscamos la caja de texto por el texto fantasma que ve el usuario (placeholder)
    const cajaDeTexto = page.getByPlaceholder('What needs to be done?');

    // 3. Interactuar: Escribimos y presionamos Enter
    await cajaDeTexto.fill('Aprender Playwright paso a paso');
    await cajaDeTexto.press('Enter');

    // 4. Aserción Clara: Verificamos que la tarea se ha añadido correctamente a la lista
    const elementoDeLaLista = page.getByTestId('todo-title');

    // CAMBIO PARA QUE FALLE A PROPÓSITO
    await expect(elementoDeLaLista).toHaveText('Texto que no existe y hara fallar la prueba');
  });

  // --- PRUEBA 2: Marcar una tarea como completada ---
  test('Debe permitir marcar una tarea como completada', async ({ page }) => {
    // 1. Navegar a la página web
    await page.goto('https://demo.playwright.dev/todomvc/');

    // 2. Preparar el estado: Añadimos una tarea rápida primero
    const cajaDeTexto = page.getByPlaceholder('What needs to be done?');
    await cajaDeTexto.fill('Comprar leche');
    await cajaDeTexto.press('Enter');

    // 3. Buen Locator: Buscamos el checkbox (casilla) guiándonos por su rol para el usuario
    const casillaCompletar = page.getByRole('checkbox', { name: 'Toggle Todo' });
    
    // Interactuar: Hacemos clic en la casilla
    await casillaCompletar.check();

    // 4. Aserción Clara: Verificamos que la caja se ha marcado visualmente (tiene la clase CSS 'completed')
    const tareaContenedor = page.getByTestId('todo-item');
    await expect(tareaContenedor).toHaveClass(/completed/);
  });

});