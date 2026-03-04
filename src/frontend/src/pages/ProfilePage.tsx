import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { AlertCircle, CheckCircle, Loader2, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BloodGroup } from "../backend.d";
import {
  BLOOD_GROUP_LABELS,
  BloodGroupBadge,
} from "../components/BloodGroupBadge";
import { NavBar } from "../components/NavBar";
import { ProtectedRoute } from "../components/ProtectedRoute";
import {
  useCreateOrUpdateDonorProfile,
  useGetDonorProfile,
  useToggleAvailability,
} from "../hooks/useQueries";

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

export function ProfilePage() {
  const { data: profile, isLoading: profileLoading } = useGetDonorProfile();
  const updateProfile = useCreateOrUpdateDonorProfile();
  const toggleAvailability = useToggleAvailability();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | "">("");
  const [lastDonationDate, setLastDonationDate] = useState("");
  const [isAvailable, setIsAvailable] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );

  // Pre-fill form when profile loads
  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
      setPhone(profile.phone);
      setCity(profile.city);
      setBloodGroup(profile.bloodGroup);
      setLastDonationDate(profile.lastDonationDate ?? "");
      setIsAvailable(profile.isAvailable);
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bloodGroup) return;

    setSaveStatus("idle");
    try {
      await updateProfile.mutateAsync({
        name,
        email,
        phone,
        city,
        bloodGroup: bloodGroup as BloodGroup,
        lastDonationDate: lastDonationDate || null,
      });
      setSaveStatus("success");
      toast.success("Profile saved successfully!");
      setTimeout(() => setSaveStatus("idle"), 3000);
    } catch {
      setSaveStatus("error");
      toast.error("Failed to save profile. Please try again.");
      setTimeout(() => setSaveStatus("idle"), 3000);
    }
  };

  const handleAvailabilityToggle = async (checked: boolean) => {
    setIsAvailable(checked);
    try {
      await toggleAvailability.mutateAsync(checked);
      toast.success(
        checked ? "You are now marked as available!" : "Marked as unavailable.",
      );
    } catch {
      // Revert
      setIsAvailable(!checked);
      toast.error("Failed to update availability.");
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background flex flex-col">
        <NavBar />

        <main className="flex-1 container mx-auto px-4 md:px-6 py-8 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-crimson/10 flex items-center justify-center">
                <User className="w-5 h-5 text-crimson" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-foreground">
                  My Donor Profile
                </h1>
                <p className="text-muted-foreground text-sm">
                  {profile ? "Update your information" : "Register as a donor"}
                </p>
              </div>
            </div>

            {profileLoading ? (
              <div
                data-ocid="profile.loading_state"
                className="flex items-center justify-center py-24"
              >
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="w-8 h-8 text-crimson animate-spin" />
                  <p className="text-muted-foreground text-sm">
                    Loading your profile...
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Availability card */}
                {profile && (
                  <Card className="mb-6 border-border/60 shadow-card">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-3 h-3 rounded-full ${isAvailable ? "bg-emerald-500" : "bg-slate-300"}`}
                          />
                          <div>
                            <p className="font-semibold text-sm text-foreground">
                              Donation Availability
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {isAvailable
                                ? "Visible to others as available"
                                : "Hidden from donor listings"}
                            </p>
                          </div>
                          {profile.bloodGroup && (
                            <BloodGroupBadge
                              bloodGroup={profile.bloodGroup}
                              size="sm"
                            />
                          )}
                        </div>
                        <Switch
                          checked={isAvailable}
                          onCheckedChange={handleAvailabilityToggle}
                          disabled={toggleAvailability.isPending}
                          data-ocid="profile.availability_switch"
                          className="data-[state=checked]:bg-emerald-500"
                        />
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Form */}
                <Card className="border-border/60 shadow-card">
                  <CardHeader className="pb-4">
                    <CardTitle className="font-display text-lg">
                      {profile ? "Update Profile" : "Create Profile"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        {/* Full Name */}
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm font-medium">
                            Full Name <span className="text-crimson">*</span>
                          </Label>
                          <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Sarah Johnson"
                            required
                            data-ocid="profile.name_input"
                            className="h-10"
                          />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="email"
                            className="text-sm font-medium"
                          >
                            Email Address{" "}
                            <span className="text-crimson">*</span>
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. sarah@email.com"
                            required
                            data-ocid="profile.email_input"
                            className="h-10"
                          />
                        </div>

                        {/* Phone */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="phone"
                            className="text-sm font-medium"
                          >
                            Phone Number <span className="text-crimson">*</span>
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. +1 234 567 8900"
                            required
                            data-ocid="profile.phone_input"
                            className="h-10"
                          />
                        </div>

                        {/* City */}
                        <div className="space-y-2">
                          <Label htmlFor="city" className="text-sm font-medium">
                            City <span className="text-crimson">*</span>
                          </Label>
                          <Input
                            id="city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. New York"
                            required
                            data-ocid="profile.city_input"
                            className="h-10"
                          />
                        </div>

                        {/* Blood Group */}
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">
                            Blood Group <span className="text-crimson">*</span>
                          </Label>
                          <Select
                            value={bloodGroup}
                            onValueChange={(val) =>
                              setBloodGroup(val as BloodGroup)
                            }
                            required
                          >
                            <SelectTrigger
                              data-ocid="profile.blood_group_select"
                              className="h-10"
                            >
                              <SelectValue placeholder="Select blood group">
                                {bloodGroup && (
                                  <div className="flex items-center gap-2">
                                    <BloodGroupBadge
                                      bloodGroup={bloodGroup as BloodGroup}
                                      size="sm"
                                    />
                                    <span>
                                      {
                                        BLOOD_GROUP_LABELS[
                                          bloodGroup as BloodGroup
                                        ]
                                      }
                                    </span>
                                  </div>
                                )}
                              </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                              {ALL_BLOOD_GROUPS.map((group) => (
                                <SelectItem key={group} value={group}>
                                  <div className="flex items-center gap-2">
                                    <BloodGroupBadge
                                      bloodGroup={group}
                                      size="sm"
                                    />
                                    <span>{BLOOD_GROUP_LABELS[group]}</span>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Last Donation Date */}
                        <div className="space-y-2">
                          <Label
                            htmlFor="lastDonation"
                            className="text-sm font-medium"
                          >
                            Last Donation Date{" "}
                            <span className="text-muted-foreground font-normal">
                              (optional)
                            </span>
                          </Label>
                          <Input
                            id="lastDonation"
                            type="date"
                            value={lastDonationDate}
                            onChange={(e) =>
                              setLastDonationDate(e.target.value)
                            }
                            data-ocid="profile.last_donation_input"
                            className="h-10"
                          />
                        </div>
                      </div>

                      {/* Availability toggle (for first-time registration) */}
                      {!profile && (
                        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border/50">
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              Mark as Available
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Show up in donor listings immediately
                            </p>
                          </div>
                          <Switch
                            checked={isAvailable}
                            onCheckedChange={setIsAvailable}
                            data-ocid="profile.availability_switch"
                            className="data-[state=checked]:bg-emerald-500"
                          />
                        </div>
                      )}

                      {/* Feedback states */}
                      {saveStatus === "success" && (
                        <div
                          data-ocid="profile.success_state"
                          className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm"
                        >
                          <CheckCircle className="w-4 h-4 flex-shrink-0" />
                          <span>Profile saved successfully!</span>
                        </div>
                      )}
                      {saveStatus === "error" && (
                        <div
                          data-ocid="profile.error_state"
                          className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
                        >
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span>Failed to save profile. Please try again.</span>
                        </div>
                      )}

                      <Button
                        type="submit"
                        disabled={updateProfile.isPending || !bloodGroup}
                        data-ocid="profile.submit_button"
                        className="w-full h-11 bg-crimson hover:bg-crimson-700 text-white font-semibold shadow-blood/20"
                      >
                        {updateProfile.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : profile ? (
                          "Update Profile"
                        ) : (
                          "Register as Donor"
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </>
            )}
          </motion.div>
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
