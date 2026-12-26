import React from 'react';
import { fireEvent, render, screen, act } from '@testing-library/react';
import Meme from './Meme';
import { translations } from '../translations';

const text = translations['pt-BR'];
const props = {
  text,
  url: 'https://example.com/image.png',
  textTop: 'hello',
  textBottom: 'world',
  textSizeTop: 10,
  textSizeBottom: 10,
};

let image;
let context;
let originalImage;
let originalPointerEvent;

beforeEach(() => {
  originalImage = window.Image;
  originalPointerEvent = window.PointerEvent;
  window.Image = class {
    constructor() {
      this.naturalWidth = 500;
      this.naturalHeight = 600;
      image = this;
    }
  };
  window.PointerEvent = class extends MouseEvent {
    constructor(type, options = {}) {
      super(type, options);
      this.pointerId = options.pointerId;
      this.pointerType = options.pointerType;
    }
  };
  context = {
    clearRect: jest.fn(),
    drawImage: jest.fn(),
    strokeText: jest.fn(),
    fillText: jest.fn(),
    measureText: jest.fn(() => ({ width: 100 })),
  };
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context);
  jest.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect').mockReturnValue({
    left: 10, top: 20, width: 250, height: 300,
  });
});

afterEach(() => {
  window.Image = originalImage;
  window.PointerEvent = originalPointerEvent;
  jest.restoreAllMocks();
});

function renderMeme() {
  const result = render(<Meme {...props} />);
  act(() => image.onload());
  return { ...result, canvas: screen.getByLabelText(text.canvasLabel) };
}

function pointer(type, canvas, x, y, extra = {}) {
  fireEvent[type](canvas, { clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', button: 0, ...extra });
}

test('drags the top caption on a scaled canvas and retains its position after props change', () => {
  const { canvas, rerender } = renderMeme();
  pointer('pointerDown', canvas, 135, 49);
  pointer('pointerMove', canvas, 185, 99);
  pointer('pointerUp', canvas, 185, 99);
  expect(context.fillText).toHaveBeenLastCalledWith('WORLD', 250, 562, 464);
  expect(context.fillText).toHaveBeenCalledWith('HELLO', 350, 148, 464);
  rerender(<Meme {...props} textTop="changed" />);
  expect(context.fillText).toHaveBeenCalledWith('CHANGED', 350, 148, 464);
});

test('drags the bottom caption by touch and stops on cancellation', () => {
  const { canvas } = renderMeme();
  pointer('pointerDown', canvas, 135, 291, { pointerType: 'touch' });
  pointer('pointerMove', canvas, 85, 191, { pointerType: 'touch' });
  expect(context.fillText).toHaveBeenLastCalledWith('WORLD', 150, 362, 464);
  pointer('pointerCancel', canvas, 85, 191, { pointerType: 'touch' });
  context.fillText.mockClear();
  pointer('pointerMove', canvas, 100, 200, { pointerType: 'touch' });
  expect(context.fillText).not.toHaveBeenCalled();
});

test('ignores background, secondary buttons and other pointers', () => {
  const { canvas } = renderMeme();
  context.fillText.mockClear();
  pointer('pointerDown', canvas, 20, 150);
  pointer('pointerMove', canvas, 50, 180);
  pointer('pointerDown', canvas, 135, 49, { button: 2 });
  pointer('pointerMove', canvas, 150, 70);
  expect(context.fillText).not.toHaveBeenCalled();
  pointer('pointerDown', canvas, 135, 49);
  pointer('pointerMove', canvas, 180, 90, { pointerId: 2 });
  expect(context.fillText).not.toHaveBeenCalled();
  pointer('pointerMove', canvas, 500, -100);
  expect(context.fillText).toHaveBeenCalledWith('HELLO', 500, 0, 464);
});