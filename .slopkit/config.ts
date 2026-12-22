/**
 * SlopKit Agency config. The relay enrols this repo because this file exists
 * on the default branch. The Rig runtime is the tenant's default.
 */
export default {
  agents: {
    scaffolder: true,
    planner: true,
    developer: true,
    reviewer: true,
    tester: true,
  },
  previewEnvironments: false,
  sync: {
    onPush: true,
    onWebhook: true,
  },
};
