const homes = { attendee: "/home/attendee", organizer: "/home/organizer", admin: "/admin" };

export function homeFor(role) {
  return homes[role?.toLowerCase()] || "/";
}

export function sessionRole() {
  const role = localStorage.getItem("role")?.toLowerCase();
  const token = localStorage.getItem("token");
  if (!token || !Object.hasOwn(homes, role)) return null;
  try {
    const payload = token.split(".")[1].replaceAll("-", "+").replaceAll("_", "/");
    return JSON.parse(atob(payload)).exp * 1000 > Date.now() ? role : null;
  } catch {
    return null;
  }
}
