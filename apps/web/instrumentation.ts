export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { logAdminAuthStatus } = await import("./lib/admin/credentials");
    logAdminAuthStatus();
  }
}
