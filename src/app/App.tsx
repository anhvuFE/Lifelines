import { StoreProvider } from './providers';
import { AppRouter } from '@/routes';

function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}

export default App;
