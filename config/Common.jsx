// For google map
import {PRIVACY_POLICY_LINK, TERMS_OF_SERVICE_LINK} from "./AllLink";

export const LATITUDE_DEFAULT = 35.68841249015874;
export const LONGITUDE_DEFAULT = 139.76756435546872;
export const EXCLUDE_API_LINKS = [
  "/login",
  "/verify",
  "/setting-password",
  "/forgot-password",
  "/forgot-password-check",
  "/forgot-password-change",
  "/refresh-token"
];
export const EXCLUDE_PAGE_LINKS = [
  "/signin/",
  "/logout/",
  "/forgot-password/",
  "/forgot-password-confirm/",
  "/setting-password-complete/",
  "/my-page/reset-password/",
  "/my-page/reset-password/reset-complete/",
  "/verify-email/",
  "/reset-password/",
  TERMS_OF_SERVICE_LINK + "/",
  PRIVACY_POLICY_LINK + "/"
];
