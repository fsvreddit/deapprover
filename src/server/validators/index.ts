import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleValidateFlairTemplateId } from "./validateFlairTemplate.js";

export const validatorRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/validate-flair-template-id",
        handler: handleValidateFlairTemplateId,
    },
];
