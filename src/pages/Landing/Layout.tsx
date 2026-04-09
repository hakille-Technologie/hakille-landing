import { Outlet } from 'react-router-dom';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Navbar } from '@/pages/Landing/components/Navbar';
import { Footer } from '@/pages/Landing/components/Footer';
import { ScrollToTop } from '@/components/Common/ScrollToTop';

interface LandingLayoutProps {
  children?: React.ReactNode;
}

export function LandingLayout({ children }: LandingLayoutProps) {

  return (
    <div className="flex flex-col h-screen">
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <main>
            {children || <Outlet />}
          </main>
          <Footer />
        </ScrollArea>
      </div>

      {/* Scroll To Top */}
      <ScrollToTop />
    </div>
  );
}
