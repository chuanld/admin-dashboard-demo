import '@testing-library/jest-dom';


if (!window.URL.createObjectURL) {
  window.URL.createObjectURL = jest.fn(() => 'mock-url');
}
HTMLCanvasElement.prototype.getContext = jest.fn();