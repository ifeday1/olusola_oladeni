import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';

const open = (path) =>
  render(
    <ChakraProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ChakraProvider>
  );

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  // The site must still work when the server is down
  global.fetch = jest.fn(() => Promise.reject(new Error('offline')));
});

test.each([
  ['/', /Rev\. Dr\. Olusola Oladeni/],
  ['/books', /Books for marriage/],
  ['/articles', /Writing on faith/],
  ['/media', /Watch and/],
  ['/contact', /Speak with/],
])('%s shows its heading without the server', async (path, heading) => {
  open(path);
  expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
});
