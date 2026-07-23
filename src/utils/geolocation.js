// Fetches approximate location info based on the visitor's IP address.
// Uses ipapi.co's free tier (no API key required, rate-limited).
export async function getLocationInfo() {
  try {
    const res = await fetch('https://ipapi.co/json/')
    if (!res.ok) throw new Error(`Geolocation request failed: ${res.status}`)
    const data = await res.json()

    return {
      ip: data.ip || "Unknown",
      city: data.city || "Unknown",
      region: data.region || "Unknown",
      country: data.country_name || "Unknown",
      timezone: data.timezone || "Unknown",
    }
  } catch (err) {
    console.error("[Geolocation] Failed to fetch location:", err)
    return {
      ip: "Unknown",
      city: "Unknown",
      region: "Unknown",
      country: "Unknown",
      timezone: "Unknown",
    }
  }
}