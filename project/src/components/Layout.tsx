import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { NetworkStatus } from './NetworkStatus';

export function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <NetworkStatus />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}