import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { onAppInstall } from "./onAppInstall.js";
import { onAppUpgrade } from "./onAppUpgrade.js";
import { onCommentCreate } from "./onCommentCreate.js";
import { onModAction } from "./onModAction.js";
import { onPostCreate } from "./onPostCreate.js";

export const triggerRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppInstall",
        path: "/internal/triggers/app-install",
        handler: onAppInstall,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onAppUpgrade",
        path: "/internal/triggers/app-upgrade",
        handler: onAppUpgrade,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onCommentCreate",
        path: "/internal/triggers/comment-create",
        handler: onCommentCreate,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onModAction",
        path: "/internal/triggers/mod-action",
        handler: onModAction,
    },
    {
        type: DevvitRouteType.Trigger,
        triggerType: "onPostCreate",
        path: "/internal/triggers/post-create",
        handler: onPostCreate,
    },
];
