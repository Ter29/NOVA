import './AppLayout.css';
import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Drawer } from '../ui/Drawer/Drawer';
import { Navigation } from './Navigation';
import { useState } from 'react';
export const AppLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-layout__main">
        <Header onMenuOpen={() => setIsMenuOpen(true)} />
        <Drawer open={isMenuOpen} title={"Menu"} onClose={() => setIsMenuOpen(false)}> 
          <Navigation onNavigate={() => setIsMenuOpen(false)}/>
        </Drawer>
        <main className="app-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
