import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type BloodGroup = {
    #APos;
    #ANeg;
    #BPos;
    #BNeg;
    #ABPos;
    #ABNeg;
    #OPos;
    #ONeg;
  };

  type DonorProfile = {
    name : Text;
    email : Text;
    phone : Text;
    city : Text;
    bloodGroup : BloodGroup;
    lastDonationDate : ?Text;
    isAvailable : Bool;
  };

  let donors = Map.empty<Principal, DonorProfile>();

  public query ({ caller }) func getDonorProfile() : async ?DonorProfile {
    donors.get(caller);
  };

  public shared ({ caller }) func createOrUpdateDonorProfile(
    name : Text,
    email : Text,
    phone : Text,
    city : Text,
    bloodGroup : BloodGroup,
    lastDonationDate : ?Text
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create/update a donor profile");
    };
    let profile : DonorProfile = {
      name;
      email;
      phone;
      city;
      bloodGroup;
      lastDonationDate;
      isAvailable = true;
    };
    donors.add(caller, profile);
  };

  public shared ({ caller }) func toggleAvailability(isAvailable : Bool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can toggle availability");
    };
    switch (donors.get(caller)) {
      case (null) { Runtime.trap("Profile does not exist. Create one first.") };
      case (?profile) {
        let updatedProfile = { profile with isAvailable };
        donors.add(caller, updatedProfile);
      };
    };
  };

  public query ({ caller }) func getAllDonors() : async [DonorProfile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view donor profiles");
    };
    donors.values().toArray();
  };

  public query ({ caller }) func getDonorsByBloodGroup(bloodGroup : BloodGroup) : async [DonorProfile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view donor profiles");
    };
    donors.values().toArray().filter(
      func(profile) {
        profile.bloodGroup == bloodGroup;
      }
    );
  };

  public query ({ caller }) func getBloodGroupCount() : async [(BloodGroup, Nat)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view blood group statistics");
    };
    var aPos = 0;
    var aNeg = 0;
    var bPos = 0;
    var bNeg = 0;
    var abPos = 0;
    var abNeg = 0;
    var oPos = 0;
    var oNeg = 0;

    donors.values().forEach(
      func(profile) {
        switch (profile.bloodGroup) {
          case (#APos) { aPos += 1 };
          case (#ANeg) { aNeg += 1 };
          case (#BPos) { bPos += 1 };
          case (#BNeg) { bNeg += 1 };
          case (#ABPos) { abPos += 1 };
          case (#ABNeg) { abNeg += 1 };
          case (#OPos) { oPos += 1 };
          case (#ONeg) { oNeg += 1 };
        };
      }
    );
    [
      (#APos, aPos),
      (#ANeg, aNeg),
      (#BPos, bPos),
      (#BNeg, bNeg),
      (#ABPos, abPos),
      (#ABNeg, abNeg),
      (#OPos, oPos),
      (#ONeg, oNeg),
    ];
  };
};
