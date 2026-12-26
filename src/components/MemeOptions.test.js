import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import MemeOptions from './MemeOptions';
import { translations } from '../translations';

const text = translations['pt-BR'];
let originalShare;
let originalCanShare;

beforeEach(() => {
  originalShare = Object.getOwnPropertyDescriptor(navigator, 'share');
  originalCanShare = Object.getOwnPropertyDescriptor(navigator, 'canShare');
});

afterEach(() => {
  if (originalShare) Object.defineProperty(navigator, 'share', originalShare);
  else delete navigator.share;
  if (originalCanShare) Object.defineProperty(navigator, 'canShare', originalCanShare);
  else delete navigator.canShare;
  jest.restoreAllMocks();
});

function setShareApis(share, canShare) {
  Object.defineProperty(navigator, 'share', { configurable: true, value: share });
  Object.defineProperty(navigator, 'canShare', { configurable: true, value: canShare });
}

function renderOptions() {
  return render(<><canvas className="meme-canvas" /><MemeOptions text={text} textSizeTop={10} textSizeBottom={10} /></>);
}

test('shares the current canvas as a PNG file', async () => {
  const share = jest.fn().mockResolvedValue();
  const canShare = jest.fn().mockReturnValue(true);
  setShareApis(share, canShare);
  const toDataURL = jest.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,cG5n');
  renderOptions();

  fireEvent.click(screen.getByRole('button', { name: text.share }));

  expect(toDataURL).toHaveBeenCalledWith('image/png');
  expect(share).toHaveBeenCalledTimes(1);
  const data = share.mock.calls[0][0];
  expect(canShare).toHaveBeenCalledWith(data);
  expect(data.files).toHaveLength(1);
  expect(data.files[0]).toBeInstanceOf(File);
  expect(data.files[0].name).toBe('best-meme.png');
  expect(data.files[0].type).toBe('image/png');
  expect(data.files[0].size).toBe(3);
});

test('explains how to share manually when the API is unavailable', () => {
  setShareApis(undefined, undefined);
  renderOptions();
  fireEvent.click(screen.getByRole('button', { name: text.share }));
  expect(screen.getByRole('status')).toHaveTextContent(text.shareUnsupported);
});

test('explains how to share manually when file sharing is unsupported', () => {
  const share = jest.fn();
  setShareApis(share, jest.fn().mockReturnValue(false));
  jest.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,cG5n');
  renderOptions();
  fireEvent.click(screen.getByRole('button', { name: text.share }));
  expect(share).not.toHaveBeenCalled();
  expect(screen.getByRole('status')).toHaveTextContent(text.shareUnsupported);
});

test('reports encoding and sharing errors', async () => {
  setShareApis(jest.fn().mockRejectedValue(new Error('Failed')), jest.fn().mockReturnValue(true));
  const toDataURL = jest.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockImplementation(() => { throw new Error('Canvas blocked'); });
  renderOptions();
  fireEvent.click(screen.getByRole('button', { name: text.share }));
  expect(screen.getByRole('status')).toHaveTextContent(text.shareError);

  toDataURL.mockReturnValue('data:image/png;base64,cG5n');
  fireEvent.click(screen.getByRole('button', { name: text.share }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(text.shareError));
});

test('does not report an error when the user cancels sharing', async () => {
  const error = new Error('Cancelled');
  error.name = 'AbortError';
  const share = jest.fn().mockRejectedValue(error);
  setShareApis(share, jest.fn().mockReturnValue(true));
  jest.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,cG5n');
  renderOptions();
  fireEvent.click(screen.getByRole('button', { name: text.share }));
  await waitFor(() => expect(share).toHaveBeenCalled());
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});