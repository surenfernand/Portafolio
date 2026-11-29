/** Set MAINTENANCE_MODE=false (e.g. in Coolify) to restore the public site. */
export function isMaintenanceMode(): boolean {
  return process.env.MAINTENANCE_MODE === "true";
}