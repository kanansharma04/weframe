import { FileText, Image as ImageIcon, Video, Music } from "lucide-react";
import { UploadDoc } from "./types";

export const initialUploads: UploadDoc[] = [
  {
    name: "Tech requirements.pdf",
    size: "200 KB",
    type: "Legal",
    icon: FileText,
    aiApp: true,
    dashboard: true,
    stage: "Full",
  },
  {
    name: "Dashboard screenshot.jpg",
    size: "700 KB",
    type: "Vendors & Assets",
    icon: ImageIcon,
    aiApp: false,
    dashboard: true,
    stage: "Onboarding",
  },
  {
    name: "Dashboard prototype recording.mp4",
    size: "25 MB",
    type: "Technology",
    icon: Video,
    aiApp: true,
    dashboard: false,
    stage: "Franchisee",
  },
  {
    name: "Financial Overview",
    size: "1.2 MB",
    type: "Financial",
    icon: FileText,
    aiApp: false,
    dashboard: true,
    stage: "Prospect",
  },
  {
    name: "UX Design Guidelines.docx",
    size: "600 KB",
    type: "Legal",
    icon: FileText,
    aiApp: true,
    dashboard: true,
    stage: "Onboarding",
  },
  {
    name: "Dashboard interaction.exp",
    size: "20 MB",
    type: "Technology",
    icon: FileText,
    aiApp: true,
    dashboard: false,
    stage: "Prospect",
  },
  {
    name: "Briefing call recording.mp3",
    size: "10 MB",
    type: "Financial",
    icon: Music,
    aiApp: false,
    dashboard: true,
    stage: "Prospect",
  }
];