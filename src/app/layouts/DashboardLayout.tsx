import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../shared/components/layout/Sidebar';
import { MobileSidebar } from '../../shared/components/layout/MobileSidebar';
import { Header } from '../../shared/components/layout/Header';
import { ContentWrapper } from '../../shared/components/layout/ContentWrapper';
import { Footer } from '../../shared/components/layout/Footer';

export function DashboardLayout() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors">
      {/* Desktop Permanent Collapsible Sidebar */}
      <Sidebar />

      {/* Mobile Drawer Sidebar */}
      <MobileSidebar />

      {/* Main Application Area */}
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        {/* Sticky Header */}
        <Header />

        {/* Scrollable Page Content Container */}
        <main className="flex-1 overflow-y-auto flex flex-col justify-between">
          <ContentWrapper>
            <Outlet />
          </ContentWrapper>
          
          {/* Dashboard Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
}
