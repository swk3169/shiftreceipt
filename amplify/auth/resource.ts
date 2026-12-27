import { defineAuth } from '@aws-amplify/backend';

/**
 * Proposed Amplify Gen 2 auth definition.
 * Not deployed yet. Email sign-in is for real stores; the judge demo stays
 * login-free through a seeded demo store and guest-readable demo data.
 */
export const auth = defineAuth({
  loginWith: {
    email: true,
  },
});
