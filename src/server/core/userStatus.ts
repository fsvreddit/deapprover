import { context, reddit } from "@devvit/web/server";
import { getUserOrUndefined } from "@fsvreddit/fsv-devvit-web-helpers";

export enum UserActiveStatus {
    Active = "active",
    Deleted = "deleted",
    SuspendedOrShadowbanned = "suspendedOrShadowbanned",
}

export async function getUserActiveStatus (username: string): Promise<UserActiveStatus> {
    const user = await getUserOrUndefined(username);
    if (user) {
        return UserActiveStatus.Active;
    }

    /* If the user could not be retrieved, they may be shadowbanned or deleted.
     *
     * This can be tested by attempting to retrieve mod notes. Mod notes for shadowbanned or suspended
     * users can be retrieved, but deleted users will return an error.
     *
     * */
    const subredditName = context.subredditName;
    try {
        await reddit.getModNotes({
            subreddit: subredditName,
            user: username,
        }).all();
        // User is either suspended or shadowbanned.
        return UserActiveStatus.SuspendedOrShadowbanned;
    } catch {
        // User is deleted.
        return UserActiveStatus.Deleted;
    }
}
