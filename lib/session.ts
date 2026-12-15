import "server-only";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifyAccessToken } from "./auth";

export async function hasPortfolioAccess() {
  return verifyAccessToken((await cookies()).get(COOKIE_NAME)?.value);
}
