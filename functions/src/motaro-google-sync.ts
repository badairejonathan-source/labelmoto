import {onSchedule} from "firebase-functions/v2/scheduler";
const {cloudRun} = require("../motaro/cloud.cjs") as {
  cloudRun: (bucket: string) => Promise<unknown>;
};
// Ne pas deployer avant validation des IAM, du bucket et du budget.
export const motaroGoogleDaily = onSchedule({
  schedule: "0 3 * * *",
  timeZone: "Europe/Paris",
  region: "us-central1",
  serviceAccount: "motaro-stats-runtime@studio-4801889514-40ebd.iam.gserviceaccount.com",
  memory: "256MiB",
  minInstances: 0,
  maxInstances: 1,
  concurrency: 1,
  timeoutSeconds: 240,
  retryCount: 0,
}, async () => {
  const result = await cloudRun("studio-4801889514-40ebd.firebasestorage.app");
  console.info("MOTARO_SYNC", result);
});
