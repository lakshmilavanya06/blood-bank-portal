import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Droplets, Search, TrendingUp, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { BloodGroup } from "../backend.d";
import {
  BLOOD_GROUP_LABELS,
  BloodGroupBadge,
} from "../components/BloodGroupBadge";
import { DonorCard } from "../components/DonorCard";
import { NavBar } from "../components/NavBar";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { useGetAllDonors, useGetBloodGroupCount } from "../hooks/useQueries";

const ALL_BLOOD_GROUPS = [
  BloodGroup.APos,
  BloodGroup.ANeg,
  BloodGroup.BPos,
  BloodGroup.BNeg,
  BloodGroup.ABPos,
  BloodGroup.ABNeg,
  BloodGroup.OPos,
  BloodGroup.ONeg,
];

type FilterGroup = BloodGroup | "ALL";

export function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: allDonors, isLoading: donorsLoading } = useGetAllDonors();
  const { data: bloodGroupCounts } = useGetBloodGroupCount();

  const countMap = useMemo(() => {
    const map = new Map<BloodGroup, number>();
    if (bloodGroupCounts) {
      for (const [group, count] of bloodGroupCounts) {
        map.set(group, Number(count));
      }
    }
    return map;
  }, [bloodGroupCounts]);

  const filteredDonors = useMemo(() => {
    const donors = allDonors ?? [];
    const byGroup =
      activeFilter === "ALL"
        ? donors
        : donors.filter((d) => d.bloodGroup === activeFilter);
    if (!searchQuery.trim()) return byGroup;
    const q = searchQuery.toLowerCase();
    return byGroup.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.phone.includes(q),
    );
  }, [allDonors, activeFilter, searchQuery]);

  const totalDonors = allDonors?.length ?? 0;
  const availableDonors = allDonors?.filter((d) => d.isAvailable).length ?? 0;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background flex flex-col">
        <NavBar />

        <main className="flex-1 container mx-auto px-4 md:px-6 py-8">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="font-display text-3xl font-bold text-foreground">
              Blood Donor Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Find available donors by blood group in your area
            </p>
          </motion.div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                label: "Total Donors",
                value: totalDonors,
                icon: Users,
                color: "text-crimson",
                bg: "bg-crimson/10",
              },
              {
                label: "Available Now",
                value: availableDonors,
                icon: TrendingUp,
                color: "text-emerald-600",
                bg: "bg-emerald-50",
              },
              {
                label: "Blood Groups",
                value: 8,
                icon: Droplets,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                label: "Cities Covered",
                value: allDonors
                  ? new Set(allDonors.map((d) => d.city)).size
                  : 0,
                icon: Search,
                color: "text-amber-600",
                bg: "bg-amber-50",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 * i }}
                className="bg-card rounded-xl border border-border/60 p-4 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p
                      className={`text-2xl font-display font-bold mt-1 ${stat.color}`}
                    >
                      {donorsLoading ? (
                        <Skeleton className="h-7 w-10 mt-1" />
                      ) : (
                        stat.value
                      )}
                    </p>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.bg}`}
                  >
                    <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11"
            />
          </div>

          {/* Blood group filter */}
          <div className="mb-6">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-3">
              Filter by Blood Group
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveFilter("ALL")}
                data-ocid="dashboard.blood_group_filter.tab"
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 border ${
                  activeFilter === "ALL"
                    ? "bg-crimson text-white border-crimson shadow-blood/20"
                    : "bg-card text-muted-foreground border-border/60 hover:border-crimson/30 hover:text-foreground"
                }`}
              >
                All ({totalDonors})
              </button>
              {ALL_BLOOD_GROUPS.map((group) => (
                <button
                  type="button"
                  key={group}
                  onClick={() => setActiveFilter(group)}
                  data-ocid="dashboard.blood_group_filter.tab"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                    activeFilter === group
                      ? "bg-crimson/10 border-crimson/40 text-foreground shadow-sm"
                      : "bg-card text-muted-foreground border-border/60 hover:border-crimson/30 hover:text-foreground"
                  }`}
                >
                  <BloodGroupBadge bloodGroup={group} size="sm" />
                  <span>{BLOOD_GROUP_LABELS[group]}</span>
                  {countMap.has(group) && (
                    <span className="text-xs text-muted-foreground">
                      ({countMap.get(group)})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Donor grid */}
          {donorsLoading ? (
            <div
              data-ocid="dashboard.loading_state"
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {Array.from({ length: 8 }, (_, i) => i).map((i) => (
                <div
                  key={`skeleton-${i}`}
                  className="rounded-xl border border-border/60 p-5 bg-card"
                >
                  <div className="flex gap-3">
                    <Skeleton className="w-12 h-12 rounded-full flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-16" />
                      <Skeleton className="h-3 w-24 mt-3" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredDonors.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="dashboard.empty_state"
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-crimson/10 flex items-center justify-center mb-4">
                <Droplets className="w-8 h-8 text-crimson/40" />
              </div>
              <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                No donors found
              </h3>
              <p className="text-muted-foreground max-w-sm">
                {activeFilter !== "ALL"
                  ? `No donors registered for ${BLOOD_GROUP_LABELS[activeFilter as BloodGroup]} blood group yet.`
                  : "No donors match your search. Try a different query."}
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              <div
                data-ocid="dashboard.donor_list"
                className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              >
                {filteredDonors.map((donor, index) => (
                  <DonorCard
                    key={`${donor.email}-${index}`}
                    donor={donor}
                    index={index}
                  />
                ))}
              </div>
            </AnimatePresence>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border/50 bg-card mt-8">
          <div className="container mx-auto px-4 py-4 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-crimson hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </ProtectedRoute>
  );
}
