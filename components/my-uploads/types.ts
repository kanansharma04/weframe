import { ComponentType } from "react";

export type UploadDoc = {
  name: string;
  size: string;
  type: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  aiApp: boolean;
  dashboard: boolean;
  stage: "Full" | "Onboarding" | "Franchisee" | "Prospect";
};
