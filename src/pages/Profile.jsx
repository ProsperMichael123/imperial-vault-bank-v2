import { useState, useEffect } from 'react'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const { currentUser, changePassword } = useAuth()
  const [activeTab, setActiveTab] = useState("Personal")
  const tabs = ["Personal", "Security", "Preferences"]

  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    country: "", address: "", city: "", accountType: "Individual",
  })
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileError, setProfileError] = useState("")
  const [profileSuccess, setProfileSuccess] = useState("")

  // Load real profile data from Firestore on mount
  useEffect(() => {
    const loadProfile = async () => {
      if (!currentUser) return
      console.log("[Profile] Loading profile for", currentUser.uid)
      try {
        const snap = await getDoc(doc(db, "users", currentUser.uid))
        if (snap.exists()) {
          const data = snap.data()
          console.log("[Profile] Loaded profile data:", data)
          setFormData({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            email: data.email || currentUser.email || "",
            phone: data.phone || "",
            country: data.country || "",
            address: data.address || "",
            city: data.city || "",
            accountType: data.accountType || "Individual",
          })
        } else {
          console.warn("[Profile] No profile document found")
        }
      } catch (err) {
        console.error("[Profile] Failed to load profile:", err)
      } finally {
        setLoading(false)
      }
    }
    loadProfile()
  }, [currentUser])

  const update = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }))

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setProfileError("")
    setProfileSuccess("")

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setProfileError("First and last name are required.")
      return
    }

    setSavingProfile(true)
    try {
      console.log("[Profile] Saving profile updates:", formData)
      // Email is intentionally excluded — changing auth email requires a
      // separate, re-authenticated Firebase Auth flow, not a Firestore write.
      const { email, ...editableFields } = formData
      await updateDoc(doc(db, "users", currentUser.uid), editableFields)
      console.log("[Profile] Profile saved successfully")
      setProfileSuccess("Profile updated successfully.")
    } catch (err) {
      console.error("[Profile] Failed to save profile:", err)
      setProfileError("Something went wrong. Please try again.")
    } finally {
      setSavingProfile(false)
    }
  }

  // --- Security tab state (unchanged from before) ---
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmNewPassword, setConfirmNewPassword] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [passwordSuccess, setPasswordSuccess] = useState("")
  const [changingPassword, setChangingPassword] = useState(false)

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setPasswordError("")
    setPasswordSuccess("")

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      setPasswordError("Fill in all password fields.")
      return
    }
    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.")
      return
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError("New passwords do not match.")
      return
    }
    if (newPassword === currentPassword) {
      setPasswordError("New password must be different from your current password.")
      return
    }

    setChangingPassword(true)
    try {
      await changePassword(currentPassword, newPassword)
      setPasswordSuccess("Password updated successfully.")
      setCurrentPassword("")
      setNewPassword("")
      setConfirmNewPassword("")
    } catch (err) {
      console.error("[Profile] Password change failed:", err.code, err.message)
      setPasswordError(
        err.code === "auth/wrong-password" || err.code === "auth/invalid-credential"
          ? "Current password is incorrect."
          : err.code === "auth/too-many-requests"
          ? "Too many attempts. Please try again later."
          : err.code === "auth/weak-password"
          ? "New password is too weak."
          : "Something went wrong. Please try again."
      )
    } finally {
      setChangingPassword(false)
    }
  }

  const inputClass = "w-full px-4 py-3 rounded-xl bg-navy border border-white/10 text-white outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
  const disabledInputClass = "w-full px-4 py-3 rounded-xl bg-navy/50 border border-white/5 text-white/40 outline-none cursor-not-allowed"
  const labelClass = "block text-sm font-medium text-white/60 mb-1.5"

  if (loading) {
    return (
      <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
        <DashboardNavbar />
        <div className="max-w-3xl mx-auto text-center text-white/40 py-20">Loading profile...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-2xl">
            {formData.firstName?.[0]?.toUpperCase() || "U"}
            {formData.lastName?.[0]?.toUpperCase() || ""}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {formData.firstName} {formData.lastName}
            </h1>
            <p className="text-white/50 text-sm">{formData.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-navy-light rounded-full p-1 mb-6 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab ? "bg-gold text-navy" : "text-white/60 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-navy-light rounded-2xl p-6 md:p-8">
          {activeTab === "Personal" && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>First Name</label>
                  <input className={inputClass} value={formData.firstName} onChange={(e) => update("firstName", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Last Name</label>
                  <input className={inputClass} value={formData.lastName} onChange={(e) => update("lastName", e.target.value)} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Email Address</label>
                <input className={disabledInputClass} value={formData.email} disabled />
                <p className="text-white/30 text-xs mt-1.5">Contact support to change your email address</p>
              </div>
              <div>
                <label className={labelClass}>Phone Number</label>
                <input className={inputClass} value={formData.phone} onChange={(e) => update("phone", e.target.value)} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Country</label>
                  <input className={inputClass} value={formData.country} onChange={(e) => update("country", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input className={inputClass} value={formData.city} onChange={(e) => update("city", e.target.value)} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Address</label>
                <input className={inputClass} value={formData.address} onChange={(e) => update("address", e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Account Type</label>
                <select className={inputClass} value={formData.accountType} onChange={(e) => update("accountType", e.target.value)}>
                  <option>Individual</option>
                  <option>Joint</option>
                  <option>Retirement (IRA)</option>
                  <option>Corporate / Institutional</option>
                  <option>Trust</option>
                </select>
              </div>

              {profileError && (
                <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2.5">
                  {profileError}
                </p>
              )}
              {profileSuccess && (
                <p className="text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-2.5">
                  {profileSuccess}
                </p>
              )}

              <button
                type="submit"
                disabled={savingProfile}
                className="mt-2 px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors disabled:opacity-50"
              >
                {savingProfile ? "Saving..." : "Save Changes"}
              </button>
            </form>
          )}

          {activeTab === "Security" && (
            <form onSubmit={handleChangePassword} className="space-y-5">
              <div>
                <label className={labelClass}>Current Password</label>
                <input
                  type="password"
                  autoComplete="current-password"
                  className={inputClass}
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>New Password</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  className={inputClass}
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Confirm New Password</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  className={inputClass}
                  placeholder="••••••••"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                />
              </div>

              {passwordError && (
                <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2.5">
                  {passwordError}
                </p>
              )}
              {passwordSuccess && (
                <p className="text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-2.5">
                  {passwordSuccess}
                </p>
              )}

              <div className="flex items-center justify-between bg-navy rounded-xl p-4 mt-2">
                <div>
                  <p className="text-white font-medium text-sm">Two-Factor Authentication</p>
                  <p className="text-white/40 text-xs mt-0.5">Add an extra layer of security to your account</p>
                </div>
                <button type="button" className="px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium hover:bg-gold/30 transition-colors">
                  Coming Soon
                </button>
              </div>

              <button
                type="submit"
                disabled={changingPassword}
                className="mt-2 px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors disabled:opacity-50"
              >
                {changingPassword ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}

          {activeTab === "Preferences" && (
            <div className="space-y-4">
              {[
                { label: "Email Notifications", desc: "Get updates about your account via email" },
                { label: "SMS Alerts", desc: "Receive text alerts for large transactions" },
                { label: "Marketing Communications", desc: "Product news, offers, and updates" },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between bg-navy rounded-xl p-4">
                  <div>
                    <p className="text-white font-medium text-sm">{pref.label}</p>
                    <p className="text-white/40 text-xs mt-0.5">{pref.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-checked:bg-gold rounded-full transition-colors"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile