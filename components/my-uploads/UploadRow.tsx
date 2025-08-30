"use client";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2, Edit } from "lucide-react";
import { UploadDoc } from "./types";

export default function UploadRow({ doc }: { doc: UploadDoc }) {
  // Assign colors based on file type
  let iconColor = "#6366f1"; // default indigo
  if (doc.type.toLowerCase().includes("pdf") || doc.name.toLowerCase().endsWith(".pdf"))
    iconColor = "#e11d48"; // rose for PDF
  if (doc.type.toLowerCase().includes("video") || doc.name.toLowerCase().endsWith(".mp4"))
    iconColor = "#0ea5e9"; // blue for video
  if (doc.type.toLowerCase().includes("image") || doc.name.toLowerCase().endsWith(".jpg"))
    iconColor = "#f59e42"; // orange for image
  if (doc.type.toLowerCase().includes("financial")) iconColor = "#10b981"; // emerald for financial
  if (doc.type.toLowerCase().includes("legal")) iconColor = "#a21caf"; // purple for legal

  return (
    <tr className="border-b hover:bg-gray-50">
      {/* File Info */}
      <td className="py-3 px-2 flex items-center gap-2">
        <doc.icon size={24} className={`drop-shadow ${iconColor === '#e11d48' ? 'text-rose-500' : iconColor === '#0ea5e9' ? 'text-blue-500' : iconColor === '#f59e42' ? 'text-orange-400' : iconColor === '#10b981' ? 'text-emerald-500' : iconColor === '#a21caf' ? 'text-purple-700' : 'text-indigo-500'}`} />
        <div>
          <p className="font-medium">{doc.name}</p>
          <p className="text-xs text-gray-400">{doc.size}</p>
        </div>
      </td>
      {/* Type */}
      <td className="py-3 px-2 text-gray-700">{doc.type}</td>
      {/* AI App Inclusion */}
      <td className="py-3 px-2">
        <Switch
          checked={doc.aiApp}
          className="data-[state=checked]:bg-green-400 data-[state=unchecked]:bg-gray-300"
        />
      </td>
      {/* Dashboard Inclusion */}
      <td className="py-3 px-2">
        <Switch
          checked={doc.dashboard}
          className="data-[state=checked]:bg-blue-400 data-[state=unchecked]:bg-gray-300"
        />
      </td>
      {/* Stage Dropdown */}
      <td className="py-3 px-2">
        <Select defaultValue={doc.stage}>
          <SelectTrigger className="w-[120px] h-8 text-xs bg-purple-50 border-purple-200 text-purple-700">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-purple-50 border-purple-200 text-purple-700">
            <SelectItem value="Full">Full</SelectItem>
            <SelectItem value="Onboarding">Onboarding</SelectItem>
            <SelectItem value="Franchisee">Franchisee</SelectItem>
            <SelectItem value="Prospect">Prospect</SelectItem>
          </SelectContent>
        </Select>
      </td>
      {/* Actions */}
      <td className="py-3 px-2 flex gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-500 hover:text-red-500 bg-red-50"
        >
          <Trash2 size={16} color="#e11d48" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-500 hover:text-blue-500 bg-blue-50"
        >
          <Edit size={16} color="#0ea5e9" />
        </Button>
      </td>
    </tr>
  );
}
