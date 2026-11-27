import { AuthProvider } from './providers/AuthContext';
import { AppRouter } from './Router';


function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
