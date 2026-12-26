import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { languages, languageStorageKey, translations } from './translations';

beforeEach(() => {
  window.localStorage.clear();
});

test('renders the meme studio headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /sua ideia/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Português (Brasil)' })).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement).toHaveAttribute('lang', 'pt-BR');
});

test.each(languages)('switches the entire interface to $code', ({ code, name }) => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name }));

  const text = translations[code];
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(text.headline);
  expect(screen.getByRole('link', { name: text.howItWorks })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: text.download })).toBeInTheDocument();
  expect(screen.getByLabelText(text.topText)).toHaveAttribute('placeholder', text.topText);
  expect(screen.getByRole('slider', { name: text.bottomSize })).toBeInTheDocument();
  expect(screen.getByText(text.livePreview)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: text.stepsTitle })).toBeInTheDocument();
  expect(screen.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement).toHaveAttribute('lang', code);
  expect(window.localStorage.getItem(languageStorageKey)).toBe(code);
});

test('restores the saved language when the app mounts again', () => {
  const { unmount } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'English (United States)' }));
  unmount();
  render(<App />);
  expect(screen.getByRole('button', { name: 'Download meme' })).toBeInTheDocument();
});

test('preserves meme text, image URL and text sizes when switching languages', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Texto de cima'), { target: { value: 'Minha piada' } });
  fireEvent.change(screen.getByLabelText('Texto de baixo'), { target: { value: 'Meu final' } });
  fireEvent.change(screen.getByLabelText('Link da imagem'), { target: { value: 'https://example.com/meme.png' } });
  fireEvent.keyDown(screen.getByRole('slider', { name: 'Tamanho do texto superior' }), { key: 'ArrowRight' });
  const size = screen.getByRole('slider', { name: 'Tamanho do texto superior' }).getAttribute('aria-valuenow');
  fireEvent.click(screen.getByRole('button', { name: 'English (United States)' }));
  expect(screen.getByLabelText('Top text')).toHaveValue('Minha piada');
  expect(screen.getByLabelText('Bottom text')).toHaveValue('Meu final');
  expect(screen.getByLabelText('Image URL')).toHaveValue('https://example.com/meme.png');
  expect(screen.getByRole('slider', { name: 'Top text size' })).toHaveAttribute('aria-valuenow', size);
});

test('falls back to Portuguese for an unsupported saved language', () => {
  window.localStorage.setItem(languageStorageKey, 'fr-FR');
  render(<App />);
  expect(screen.getByRole('button', { name: 'Baixar meme' })).toBeInTheDocument();
});

test('allows language switching when browser storage is blocked', () => {
  const getItem = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Blocked'); });
  const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Blocked'); });
  try {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Español (España)' }));
    expect(screen.getByRole('button', { name: 'Descargar meme' })).toBeInTheDocument();
  } finally {
    getItem.mockRestore();
    setItem.mockRestore();
  }
});

test('all languages have the same translation keys', () => {
  const keys = Object.keys(translations['pt-BR']).sort();
  languages.forEach(({ code }) => {
    expect(Object.keys(translations[code]).sort()).toEqual(keys);
    expect(translations[code].steps).toHaveLength(3);
    expect(translations[code].ticker).toHaveLength(4);
  });
});
