import { useState } from 'react'
import DashboardNavbar from '../components/dashboard/DashboardNavbar'

function Profile() {
  const [activeTab, setActiveTab] = useState("Personal")
  const tabs = ["Personal", "Security", "Preferences"]

  const [formData, setFormData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    country: "Nigeria",
    address: "123 Broad Street",
    city: "Lagos",
    accountType: "Individual",
  })

  const update = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }))

  const inputClass = "w-full px-4 py-3 rounded-xl bg-navy border border-white/10 text-white outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
  const labelClass = "block text-sm font-medium text-white/60 mb-1.5"

  return (
    <div className="min-h-screen bg-navy p-4 md:p-6 space-y-4">
      <DashboardNavbar />

      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-navy font-bold text-2xl">
            JD
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{formData.firstName} {formData.lastName}</h1>
            <p className="text-white/50 text-sm">{formData.email}</p>
          </div>
        </div>

        {/* Tabs */}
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
            <div className="space-y-5">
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
                <input className={inputClass} value={formData.email} onChange={(e) => update("email", e.target.value)} />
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

              <button className="mt-2 px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors">
                Save Changes
              </button>
            </div>
          )}

          {activeTab === "Security" && (
            <div className="space-y-5">
              <div>
                <label className={labelClass}>Current Password</label>
                <input type="password" className={inputClass} placeholder="••••••••" />
              </div>
              <div>
                <label className={labelClass}>New Password</label>
                <input type="password" className={inputClass} placeholder="••••••••" />
              </div>
              <div>
                <label className={labelClass}>Confirm New Password</label>
                <input type="password" className={inputClass} placeholder="••••••••" />
              </div>

              <div className="flex items-center justify-between bg-navy rounded-xl p-4 mt-2">
                <div>
                  <p className="text-white font-medium text-sm">Two-Factor Authentication</p>
                  <p className="text-white/40 text-xs mt-0.5">Add an extra layer of security to your account</p>
                </div>
                <button className="px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium hover:bg-gold/30 transition-colors">
                  Enable
                </button>
              </div>

              <button className="mt-2 px-6 py-3 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors">
                Update Password
              </button>
            </div>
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