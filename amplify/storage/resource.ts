import { defineStorage } from '@aws-amplify/backend';

/**
 * Proposed photo-evidence storage.
 * Demo photos live under demo/* and are guest-readable for judging.
 * Real-store photos live under stores/{entity_id}/* and stay owner-scoped.
 * Verify the exact access rules against the installed Amplify skill before
 * the first deploy; do not widen these rules to make an upload error go away.
 */
export const storage = defineStorage({
  name: 'shiftreceiptPhotos',
  access: (allow) => ({
    'demo/*': [
      allow.guest.to(['get', 'list', 'write']),
      allow.authenticated.to(['get', 'list', 'write', 'delete']),
    ],
    'stores/{entity_id}/*': [
      allow.entity('identity').to(['get', 'list', 'write', 'delete']),
    ],
  }),
});
