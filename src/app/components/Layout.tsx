import { Outlet } from 'react-router';
import { LanguageProvider } from '../context/LanguageContext';
import { CustomCursor } from './CustomCursor';

export function Layout() {
  return (
    <LanguageProvider>
      <div className="min-h-screen" style={{ cursor: 'none' }}>
        <CustomCursor />
        <Outlet />
      </div>
    </LanguageProvider>
  );
}
