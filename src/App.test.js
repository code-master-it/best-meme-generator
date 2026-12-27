import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import { languages, languageStorageKey, translations } from './translations';
import { legalContent } from './legalContent';

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  window.localStorage.clear();
});

test('renders the meme studio headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /sua ideia/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Português (Brasil)' })).toHaveAttribute('aria-pressed', 'true');
  expect(document.documentElement).toHaveAttribute('lang', 'pt-BR');
});

test('updates search and social metadata when the language changes', async () => {
  const initialDescription = document.createElement('meta');
  initialDescription.setAttribute('data-react-helmet', 'true');
  initialDescription.setAttribute('name', 'description');
  initialDescription.setAttribute('content', translations['pt-BR'].description);
  document.head.appendChild(initialDescription);
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'English (United States)' }));

  await waitFor(() => {
    expect(document.title).toBe(translations['en-US'].seoTitle);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', translations['en-US'].description);
    expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', translations['en-US'].seoTitle);
    expect(document.querySelector('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    expect(document.querySelector('meta[name="twitter:description"]')).toHaveAttribute('content', translations['en-US'].description);
  });
});

test.each(['privacy', 'terms'])('uses page-specific metadata for %s', async (page) => {
  window.history.replaceState({}, '', `/${page}`);
  render(<App />);
  const title = `${translations['pt-BR'][page]} | Best Meme Generator`;
  await waitFor(() => {
    expect(document.title).toBe(title);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', legalContent['pt-BR'][page].intro);
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', title);
  });
});

test.each(languages)('switches the entire interface to $code', ({ code, name }) => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name }));

  const text = translations[code];
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(text.headline);
  expect(screen.getAllByRole('link', { name: text.howItWorks })).toHaveLength(2);
  expect(screen.getByRole('button', { name: text.download })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: text.share })).toBeInTheDocument();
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

test('footer links to the creator and legal pages', () => {
  render(<App />);
  const footer = within(screen.getByRole('contentinfo'));
  expect(footer.getByRole('link', { name: 'Criador' })).toHaveAttribute('href', '#maker');
  expect(footer.getByRole('link', { name: 'Política de Privacidade' })).toHaveAttribute('href', '/privacy');
  expect(footer.getByRole('link', { name: 'Termos de Uso' })).toHaveAttribute('href', '/terms');
});

test.each(['privacy', 'terms'])('renders %s directly and translates it', (page) => {
  window.history.replaceState({}, '', `/${page}`);
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(translations['pt-BR'][page]);
  expect(screen.getByRole('link', { name: translations['pt-BR'][page] })).toHaveAttribute('aria-current', 'page');
  expect(within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Criador' })).toHaveAttribute('href', '/#maker');
  languages.forEach(({ code, name }) => {
    fireEvent.click(screen.getByRole('button', { name }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(translations[code][page]);
    expect(screen.getByText(legalContent[code][page].intro)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: legalContent[code][page].sections[0].title })).toBeInTheDocument();
  });
});
