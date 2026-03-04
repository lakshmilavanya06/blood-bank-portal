# Blood Bank Portal

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Login / Registration page with email + password authentication
- Donor registration form: name, email, blood group (A+, A-, B+, B-, AB+, AB-, O+, O-), phone, city, last donation date, availability status
- Dashboard page (authenticated) showing available donors filterable by blood group
- Donor profile management (view/edit own profile)
- Admin view: all donors listed with blood group filter
- Backend data store for user accounts and donor profiles

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Select `authorization` component for login/registration.
2. Generate Motoko backend with:
   - User identity linked to donor profile
   - Donor profile CRUD (createProfile, updateProfile, getMyProfile)
   - Query donors by blood group (getDonorsByBloodGroup, getAllDonors)
   - Blood group type: variant with all 8 types
   - Availability toggle
3. Frontend pages:
   - `/` -- Landing / Login page with registration tab
   - `/dashboard` -- Authenticated dashboard showing donor search by blood group
   - `/profile` -- Logged-in user's donor profile form (create/edit)
4. Dashboard filters donors by selected blood group, shows name, city, phone, availability badge
5. Wire authorization component for login/register flows
