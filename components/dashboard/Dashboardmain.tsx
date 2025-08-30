import AccountProgress from "./accountprogress";
import FranchiseesOverview from "./franchiseoverview";
import KeyInsights from "./insights";
import ProspectLeads from "./leads";

export default function DashboardMain() {
  return (
    <main className="p-2 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
      <AccountProgress />
      <FranchiseesOverview />
      <div className="flex flex-col gap-4 md:gap-6 border-4 border-purple-500 rounded-2xl bg-white shadow-sm p-2 md:p-6">
        <KeyInsights />
        <ProspectLeads />
      </div>
    </main>
  );
}
