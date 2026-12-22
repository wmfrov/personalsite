import { lazy, Suspense, useEffect, useState } from 'react';
import Desktop from './desktop/Desktop';

const Dashboard = lazy(() => import('./pages/Dashboard'));

export default function App() {
  const [archive, setArchive] = useState(Boolean(location.hash));
  useEffect(() => {
    const navigate = () => setArchive(Boolean(location.hash));
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  return archive ? (
    <Suspense fallback={null}>
      <Dashboard />
    </Suspense>
  ) : (
    <Desktop />
  );
}
