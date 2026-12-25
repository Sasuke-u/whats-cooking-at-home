import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { SmoothScroll } from './SmoothScroll';

export function Layout() {
  return (
    <SmoothScroll>
      <div className="flex min-h-svh flex-col bg-cream text-brown">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
