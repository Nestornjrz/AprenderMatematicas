import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import en from '../locales/en.json';
import es from '../locales/es.json';
import { HomePage } from './HomePage';

test('shows the app title in both languages', () => {
  render(<HomePage />);
  expect(screen.getByRole('heading', { name: es.app.title })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: en.app.title })).toBeInTheDocument();
});
