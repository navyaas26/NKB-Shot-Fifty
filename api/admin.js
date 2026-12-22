import { cmsHandler } from "../server/cms-handler.mjs";
import { githubStore } from "../server/cms-store.mjs";

const credentials = () => ({ passwordHash: process.env.NKB_ADMIN_PASSWORD_HASH, sessionKey: process.env.NKB_ADMIN_SESSION_KEY });
const token = process.env.NKB_CMS_GITHUB_TOKEN;
const canPublish = token && !["preview", "development"].includes(process.env.VERCEL_ENV);

export default cmsHandler({ store: canPublish ? githubStore(token) : null, credentials, secure: true });
