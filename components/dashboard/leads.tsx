const leads = [
  { name: "Wade Warren", stage: "Initial Inquiry" },
  { name: "Ava Wright", stage: "Initial Inquiry" },
  { name: "Cody Fisher", stage: "Initial Inquiry" },
];

export default function ProspectLeads() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 md:p-6">
      <h3 className="text-sm md:text-md mb-2 md:mb-4 text-black font-bold">
        Prospect Leads
      </h3>
      <ul className="space-y-2 md:space-y-3">
        {leads.map((lead) => (
          <li key={lead.name} className="flex items-center justify-between">
            <div className="flex items-center gap-1 md:gap-2">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-200" />
              <span className="text-xs md:text-sm font-medium text-gray-900">
                {lead.name}
              </span>
            </div>
            <span className="text-xs md:text-sm text-gray-900">
              Stage: {lead.stage}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
