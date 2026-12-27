/**
 * ShiftReceipt data adapter (local prototype).
 *
 * The UI currently runs on localStorage. This adapter isolates the mapping
 * between UI items and the proposed Amplify Data `ShiftException` model so
 * the migration only replaces load/save, not the screens.
 *
 * Amplify migration sketch (after approval and skill installation):
 *   import { generateClient } from 'aws-amplify/data';
 *   const client = generateClient();
 *   await client.models.ShiftException.list({ filter: { storeId: { eq: DEMO_STORE_ID } } });
 *   await client.models.ShiftException.create(toAmplifyException(item, DEMO_STORE_ID));
 * Photo evidence moves to Amplify Storage: uploadData({ path: `demo/${id}.jpg`, data: file }).
 */
(function (global) {
  'use strict';

  function toAmplifyException(item, storeId) {
    return {
      storeId: storeId,
      title: item.title,
      note: item.note,
      category: item.category,
      urgency: item.urgency,
      status: item.resolved ? 'resolved' : 'open',
      photoKey: item.photoKey || null,
      createdByLabel: item.by,
      acknowledgedByLabel: item.ackBy || null,
      resolvedByLabel: item.resolvedBy || null,
      carriedCount: item.carried || 0,
    };
  }

  function fromAmplifyException(record, photoUrl) {
    return {
      id: record.id,
      title: record.title,
      note: record.note,
      category: record.category,
      urgency: record.urgency,
      by: record.createdByLabel,
      ageHours: record.createdAt
        ? Math.max(0, Math.round((Date.now() - Date.parse(record.createdAt)) / 3600000))
        : 0,
      carried: record.carriedCount || 0,
      ackBy: record.acknowledgedByLabel || null,
      photo: photoUrl || null,
      photoKey: record.photoKey || null,
      resolved: record.status === 'resolved',
      resolvedBy: record.resolvedByLabel || null,
    };
  }

  var api = { toAmplifyException: toAmplifyException, fromAmplifyException: fromAmplifyException };
  global.ShiftReceiptAdapter = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
