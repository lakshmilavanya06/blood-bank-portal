import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DonorProfile {
    city: string;
    name: string;
    lastDonationDate?: string;
    isAvailable: boolean;
    email: string;
    bloodGroup: BloodGroup;
    phone: string;
}
export enum BloodGroup {
    ANeg = "ANeg",
    APos = "APos",
    BNeg = "BNeg",
    BPos = "BPos",
    ONeg = "ONeg",
    OPos = "OPos",
    ABNeg = "ABNeg",
    ABPos = "ABPos"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOrUpdateDonorProfile(name: string, email: string, phone: string, city: string, bloodGroup: BloodGroup, lastDonationDate: string | null): Promise<void>;
    getAllDonors(): Promise<Array<DonorProfile>>;
    getBloodGroupCount(): Promise<Array<[BloodGroup, bigint]>>;
    getCallerUserRole(): Promise<UserRole>;
    getDonorProfile(): Promise<DonorProfile | null>;
    getDonorsByBloodGroup(bloodGroup: BloodGroup): Promise<Array<DonorProfile>>;
    isCallerAdmin(): Promise<boolean>;
    toggleAvailability(isAvailable: boolean): Promise<void>;
}
