import Sidebar from "@/components/sidebar";
import DashboardMain from "@/components/dashboard/Dashboardmain";
import Navbar from "@/components/appbar";
import MyUploads from "@/components/my-uploads/MyUploads";

export default function Page() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className="w-full md:w-64 border-r bg-white sticky top-0 h-16 md:h-screen overflow-y-auto flex-shrink-0">
          <Sidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-2 md:p-6 space-y-4 md:space-y-8 min-w-0">
          <DashboardMain />
          <div className="w-full md:w-full max-w-full ml-0 md:ml-0 md:mr-0 md:mx-0 mt-4 md:mt-8">
            <MyUploads />
          </div>
        </main>
      </div>
    </>
  );
}
