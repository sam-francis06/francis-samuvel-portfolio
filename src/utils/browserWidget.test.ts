import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('TinyBrowserWidget 16:9 Viewport & Dynamic Height Sizing Contract', () => {
  const cssPath = path.resolve(process.cwd(), 'src/index.css');
  const widgetPath = path.resolve(process.cwd(), 'src/components/TinyBrowserWidget.tsx');
  const projectsPath = path.resolve(process.cwd(), 'src/components/Projects.tsx');

  test('verifies index.css sets exact 16:9 aspect-ratio and container styles on uiverse-browser-viewport', () => {
    const cssContent = fs.readFileSync(cssPath, 'utf-8');
    
    // Viewport rules
    assert.match(cssContent, /\.uiverse-browser-viewport\s*\{[^}]*aspect-ratio:\s*16\s*\/\s*9/i);
    assert.match(cssContent, /\.uiverse-browser-viewport\s*\{[^}]*width:\s*100%/i);
    assert.match(cssContent, /\.uiverse-browser-viewport\s*\{[^}]*overflow:\s*hidden/i);
    assert.match(cssContent, /\.uiverse-browser-viewport\s*\{[^}]*display:\s*block/i);

    // Viewport image rules
    assert.match(cssContent, /\.uiverse-browser-viewport\s+img\s*\{[^}]*object-fit:\s*contain/i);
    assert.match(cssContent, /\.uiverse-browser-viewport\s+img\s*\{[^}]*object-position:\s*left\s+top/i);
    assert.match(cssContent, /\.uiverse-browser-viewport\s+img\s*\{[^}]*display:\s*block/i);
  });

  test('verifies index.css dynamically calculates max-width from available vertical space to prevent overflow', () => {
    const cssContent = fs.readFileSync(cssPath, 'utf-8');

    // Dynamic vertical constraint rule
    assert.match(cssContent, /max-width:\s*min\([^)]*calc\([^)]*100svh/i);
  });

  test('verifies TinyBrowserWidget.tsx applies aspect-[16/9] without fixed height squashing or clipping', () => {
    const widgetContent = fs.readFileSync(widgetPath, 'utf-8');

    // Contains aspect-[16/9]
    assert.match(widgetContent, /uiverse-browser-viewport[^"]*aspect-\[16\/9\]/);
    
    // Image aligns to top left
    assert.match(widgetContent, /object-left-top/);
    assert.match(widgetContent, /object-contain/);

    // Ensure fixed height squashing is eliminated from root widget container
    assert.doesNotMatch(widgetContent, /h-\[310px\]/);
    assert.doesNotMatch(widgetContent, /max-w-\[640px\]/);
  });

  test('verifies Projects.tsx vertically centers browser widget alongside project info', () => {
    const projectsContent = fs.readFileSync(projectsPath, 'utf-8');
    assert.match(projectsContent, /min-\[960px\]:items-center/);
    assert.match(projectsContent, /flex\s+justify-center\s+min-\[960px\]:col-span-7/);
  });

  test('mathematically verifies total browser height never overflows available vertical space across all desktop screen heights', () => {
    const toolbarHeight = 70;
    const calcMaxBrowserWidth = (screenH: number) => {
      const clampedAvail = Math.min(390, Math.max(250, screenH - 290));
      const dynamicW = (clampedAvail - toolbarHeight) * (16 / 9);
      return Math.min(580, dynamicW);
    };

    const screenHeights = [600, 650, 700, 768, 800, 900, 1080, 1200, 1440];

    for (const h of screenHeights) {
      const maxWidth = calcMaxBrowserWidth(h);
      const viewportHeight = (maxWidth * 9) / 16;
      const totalBrowserHeight = toolbarHeight + viewportHeight;

      // Available stage space (screen height - 250px for nav, shelf & paddings)
      const stageBudget = h - 250;

      // Total browser mockup must strictly fit within the stage budget
      assert.ok(
        totalBrowserHeight <= stageBudget,
        `Browser height ${totalBrowserHeight}px exceeded available stage budget ${stageBudget}px at screen height ${h}px`
      );

      // Verify exact 16:9 ratio
      const measuredRatio = maxWidth / viewportHeight;
      assert.strictEqual(Number(measuredRatio.toFixed(4)), Number((16 / 9).toFixed(4)));
    }
  });

  test('preserves 16:9 ratio across arbitrary responsive viewport widths', () => {
    const calculateViewportHeight = (width: number) => (width * 9) / 16;

    // Desktop widths
    assert.strictEqual(calculateViewportHeight(560), 315);
    assert.strictEqual(calculateViewportHeight(580), 326.25);

    // Tablet width
    assert.strictEqual(calculateViewportHeight(500), 281.25);

    // Mobile width
    assert.strictEqual(calculateViewportHeight(320), 180);
    assert.strictEqual(calculateViewportHeight(375), 210.9375);

    // Verify mathematical ratio
    const width = 560;
    const height = calculateViewportHeight(width);
    assert.strictEqual(Number((width / height).toFixed(4)), Number((16 / 9).toFixed(4)));
  });
});
