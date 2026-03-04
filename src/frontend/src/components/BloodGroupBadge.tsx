import { BloodGroup } from "../backend.d";

interface BloodGroupBadgeProps {
  bloodGroup: BloodGroup;
  size?: "sm" | "md" | "lg";
}

const BLOOD_GROUP_LABELS: Record<BloodGroup, string> = {
  [BloodGroup.APos]: "A+",
  [BloodGroup.ANeg]: "A−",
  [BloodGroup.BPos]: "B+",
  [BloodGroup.BNeg]: "B−",
  [BloodGroup.ABPos]: "AB+",
  [BloodGroup.ABNeg]: "AB−",
  [BloodGroup.OPos]: "O+",
  [BloodGroup.ONeg]: "O−",
};

const BLOOD_GROUP_CLASSES: Record<BloodGroup, string> = {
  [BloodGroup.APos]: "blood-group-apos",
  [BloodGroup.ANeg]: "blood-group-aneg",
  [BloodGroup.BPos]: "blood-group-bpos",
  [BloodGroup.BNeg]: "blood-group-bneg",
  [BloodGroup.ABPos]: "blood-group-abpos",
  [BloodGroup.ABNeg]: "blood-group-abneg",
  [BloodGroup.OPos]: "blood-group-opos",
  [BloodGroup.ONeg]: "blood-group-oneg",
};

const SIZE_CLASSES = {
  sm: "text-xs px-2 py-0.5 min-w-[2rem]",
  md: "text-sm px-2.5 py-1 min-w-[2.5rem]",
  lg: "text-base px-3 py-1.5 min-w-[3rem]",
};

export function BloodGroupBadge({
  bloodGroup,
  size = "md",
}: BloodGroupBadgeProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-bold font-display tabular-nums ${SIZE_CLASSES[size]} ${BLOOD_GROUP_CLASSES[bloodGroup]}`}
    >
      {BLOOD_GROUP_LABELS[bloodGroup]}
    </span>
  );
}

export { BLOOD_GROUP_LABELS };
