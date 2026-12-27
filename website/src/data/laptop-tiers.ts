import { HardwareMode, LaptopTier, Tool, ToolHardware } from "@/types";

export interface LaptopTierInfo {
  id: LaptopTier;
  label: string;
  description: string;
  badgeClass: string;
}

export const laptopTiers: LaptopTierInfo[] = [
  {
    id: "ringan",
    label: "Light",
    description: "Up to 4 GB RAM, CPU only",
    badgeClass: "border-[#10b981]/20 bg-[#10b981]/10 text-[#047857]",
  },
  {
    id: "menengah",
    label: "Medium",
    description: "8 GB RAM, integrated GPU",
    badgeClass: "border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#2563eb]",
  },
  {
    id: "tinggi",
    label: "High",
    description: "16 GB RAM or 4-8 GB GPU",
    badgeClass: "border-[#f59e0b]/20 bg-[#f59e0b]/10 text-[#b45309]",
  },
  {
    id: "sangat-berat",
    label: "Workstation",
    description: "32 GB+ RAM or 12 GB+ GPU",
    badgeClass: "border-[#8b5cf6]/20 bg-[#8b5cf6]/10 text-[#7c3aed]",
  },
];

const tierOrder: Record<LaptopTier, number> = {
  ringan: 0,
  menengah: 1,
  tinggi: 2,
  "sangat-berat": 3,
};

export function getLaptopTierInfo(tier: LaptopTier): LaptopTierInfo {
  return laptopTiers.find((item) => item.id === tier) ?? laptopTiers[0];
}

export function isTierCompatible(minTier: LaptopTier, laptopTier: LaptopTier): boolean {
  return tierOrder[minTier] <= tierOrder[laptopTier];
}

export function isToolCompatible(tool: Tool, laptopTier: LaptopTier): boolean {
  return isTierCompatible(tool.hardware.minTier, laptopTier);
}

export function getHardwareModeLabel(mode: HardwareMode): string {
  if (mode === "web") return "Web / API";
  if (mode === "local") return "Local";
  return "Hybrid";
}

export function getHardwareRequirements(hardware: ToolHardware): string[] {
  if (!hardware.requirements) return [];
  const requirements: string[] = [];
  if (hardware.requirements.ramGB) {
    requirements.push(`RAM min. ${hardware.requirements.ramGB} GB`);
  }
  if (hardware.requirements.vramGB) {
    requirements.push(`VRAM min. ${hardware.requirements.vramGB} GB`);
  }
  if (hardware.requirements.storageGB) {
    requirements.push(`Storage min. ${hardware.requirements.storageGB} GB`);
  }
  return requirements;
}
