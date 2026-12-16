import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { SchedulerJob } from "../core/constants.js";
import { handleCleanupJob } from "./handleCleanup.js";
import { handleDeapproveInactiveUsersJob } from "./handleDeapproveInactiveUsers.js";
import { handleRecordInitialApprovedUsersJob } from "./handleRecordInitialApprovedUsers.js";

export type { CleanupJobData } from "./handleCleanup.js";
export type { DeapproveInactiveUsersJobData } from "./handleDeapproveInactiveUsers.js";
export type { RecordInitialApprovedUsersJobData } from "./handleRecordInitialApprovedUsers.js";

export const taskRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.Cleanup,
        path: "/internal/scheduler/cleanup",
        handler: handleCleanupJob,
    },
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.DeapproveInactiveUsers,
        path: "/internal/scheduler/deapprove-inactive-users",
        handler: handleDeapproveInactiveUsersJob,
    },
    {
        type: DevvitRouteType.Task,
        jobName: SchedulerJob.RecordInitialApprovedUsers,
        path: "/internal/scheduler/record-initial-approved-users",
        handler: handleRecordInitialApprovedUsersJob,
    },
];
