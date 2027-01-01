import { act, fireEvent, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, expect, test } from 'vitest';
import i18n from '../i18n';
import { readSavedLanguage } from '../i18n/language';
import en from '../locales/en.json';
import es from '../locales/es.json';
import { Layout } from './Layout';

beforeEach(async () => {
  localStorage.clear();
  await act(() => i18n.changeLanguage('es'));
});

test('one click changes the language and keeps what the user was typing', () => {
  const routes = [{ element: <Layout />, children: [{ path: '/', element: <input /> }] }];
  render(<RouterProvider router={createMemoryRouter(routes)} />);
  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: '2x + 2' } });

  fireEvent.click(screen.getByRole('button', { name: es.language.switchToOther }));

  expect(screen.getByRole('button', { name: en.language.switchToOther })).toBeInTheDocument();
  expect(screen.getByRole('textbox')).toBe(input);
  expect(input).toHaveValue('2x + 2');
  expect(document.documentElement.lang).toBe('en');
  expect(document.title).toBe(en.app.title);
  expect(readSavedLanguage()).toBe('en');
});
