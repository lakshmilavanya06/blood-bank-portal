import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, MapPin, Phone, XCircle } from "lucide-react";
import { motion } from "motion/react";
import type { DonorProfile } from "../backend.d";
import { BloodGroupBadge } from "./BloodGroupBadge";

interface DonorCardProps {
  donor: DonorProfile;
  index: number;
}

export function DonorCard({ donor, index }: DonorCardProps) {
  const initials = donor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06, ease: "easeOut" }}
      data-ocid={`dashboard.donor.card.${index + 1}`}
    >
      <Card className="group relative overflow-hidden border-border/60 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 bg-card">
        {/* Decorative top stripe using blood group color */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-crimson-500/60 via-crimson/80 to-crimson-700/60" />

        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-crimson-100 border-2 border-crimson/20 flex items-center justify-center">
                <span className="font-display font-bold text-crimson text-sm">
                  {initials}
                </span>
              </div>
              {/* Availability indicator */}
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card ${
                  donor.isAvailable ? "bg-emerald-500" : "bg-slate-400"
                }`}
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <h3 className="font-semibold text-foreground text-sm leading-tight truncate">
                    {donor.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    {donor.isAvailable ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    )}
                    <span
                      className={`text-xs font-medium ${
                        donor.isAvailable
                          ? "text-emerald-600"
                          : "text-muted-foreground"
                      }`}
                    >
                      {donor.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
                <BloodGroupBadge bloodGroup={donor.bloodGroup} size="md" />
              </div>

              {/* Details */}
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 flex-shrink-0 text-crimson/60" />
                  <span className="truncate">{donor.city}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Phone className="w-3 h-3 flex-shrink-0 text-crimson/60" />
                  <span className="truncate">{donor.phone}</span>
                </div>
                {donor.lastDonationDate && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3 flex-shrink-0 text-crimson/60" />
                    <span>Last donated: {donor.lastDonationDate}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
