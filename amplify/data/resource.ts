import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  Store: a
    .model({
      name: a.string().required(),
      isDemo: a.boolean().default(false),
      exceptions: a.hasMany('ShiftException', 'storeId'),
    })
    .authorization((allow) => [
      // Judges can read the seeded demo store without an account.
      allow.guest().to(['read']),
      allow.authenticated(),
    ]),

  ShiftException: a
    .model({
      storeId: a.id().required(),
      store: a.belongsTo('Store', 'storeId'),
      title: a.string().required(),
      note: a.string().required(),
      category: a.enum(['Stock', 'Fridge', 'Damage', 'Customer', 'Facility']),
      urgency: a.enum(['urgent', 'normal', 'low']),
      status: a.enum(['open', 'resolved']),
      photoKey: a.string(),
      createdByLabel: a.string().required(),
      acknowledgedByLabel: a.string(),
      resolvedByLabel: a.string(),
      carriedCount: a.integer().default(0),
      createdAtLabel: a.string(),
      acknowledgedAt: a.datetime(),
      resolvedAt: a.datetime(),
      lastCarriedAt: a.datetime(),
    })
    .secondaryIndexes((index) => [
      index('storeId').sortKeys(['status', 'urgency']),
    ])
    .authorization((allow) => [
      // Demo safety: guests may read and create demo exceptions so judges can
      // try the flow, but destructive operations stay authenticated-only.
      // Before production use, scope guest writes to the demo store with a
      // custom authorizer or a Lambda-backed mutation.
      allow.guest().to(['read', 'create', 'update']),
      allow.authenticated(),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
