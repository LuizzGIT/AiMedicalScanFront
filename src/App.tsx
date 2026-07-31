    import { createGlobalStyle } from 'styled-components';
import { Home } from './pages/Home/Home';
 
const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }
 
  body {
    margin: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
`;
 
export function App() {
  return (
    <>
      <GlobalStyle />
      <Home />
    </>
  );
}