import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { BloodGroup, DonorProfile } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllDonors() {
  const { actor, isFetching } = useActor();
  return useQuery<DonorProfile[]>({
    queryKey: ["donors"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDonors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDonorsByBloodGroup(bloodGroup: BloodGroup) {
  const { actor, isFetching } = useActor();
  return useQuery<DonorProfile[]>({
    queryKey: ["donors", "bloodGroup", bloodGroup],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDonorsByBloodGroup(bloodGroup);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBloodGroupCount() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[BloodGroup, bigint]>>({
    queryKey: ["bloodGroupCount"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBloodGroupCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetDonorProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<DonorProfile | null>({
    queryKey: ["donorProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDonorProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateOrUpdateDonorProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      city: string;
      bloodGroup: BloodGroup;
      lastDonationDate: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createOrUpdateDonorProfile(
        data.name,
        data.email,
        data.phone,
        data.city,
        data.bloodGroup,
        data.lastDonationDate,
      );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["donorProfile"] });
      void queryClient.invalidateQueries({ queryKey: ["donors"] });
      void queryClient.invalidateQueries({ queryKey: ["bloodGroupCount"] });
    },
  });
}

export function useToggleAvailability() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (isAvailable: boolean) => {
      if (!actor) throw new Error("Not connected");
      return actor.toggleAvailability(isAvailable);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["donorProfile"] });
      void queryClient.invalidateQueries({ queryKey: ["donors"] });
    },
  });
}
