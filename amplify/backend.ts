import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource';
import { data } from './data/resource';
import { storage } from './storage/resource';

/**
 * Proposed Amplify Gen 2 backend entry point.
 * This file is prepared locally only. Nothing has been deployed.
 */
defineBackend({
  auth,
  data,
  storage,
});
