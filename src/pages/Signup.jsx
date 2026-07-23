import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const steps = [
  "Personal Info",
  "Address",
  "Identity",
  "Financial Profile",
  "Investment Profile",
  "Security",
]

function Signup() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [step, setStep] = useState(1)
  const [submitError, setSubmitError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", dob: "", email: "", phone: "",
    country: "", address: "", city: "", state: "", postalCode: "",
    taxId: "", idType: "Passport", idNumber: "",
    employmentStatus: "Employed", employer: "", occupation: "",
    annualIncome: "$50,000 - $100,000", netWorth: "$100,000 - $500,000", sourceOfFunds: "Employment Income",
    experience: "Beginner", riskTolerance: "Moderate", goal: "Long-Term Growth", accountType: "Individual",
    password: "", confirmPassword: "", accreditedInvestor: false, agreeTerms: false,
  })

  const update = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }))

  const validateStep = (currentStep) => {
    const errors = {}

    if (currentStep === 1) {
      if (!formData.firstName.trim()) errors.firstName = "First name is required"
      if (!formData.lastName.trim()) errors.lastName = "Last name is required"
      if (!formData.dob) {
        errors.dob = "Date of birth is required"
      } else {
        const age = (new Date() - new Date(formData.dob)) / (1000 * 60 * 60 * 24 * 365.25)
        if (age < 18) errors.dob = "You must be at least 18 years old"
      }
      if (!formData.email.trim()) {
        errors.email = "Email is required"
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Enter a valid email address"
      }
      if (!formData.phone.trim()) {
        errors.phone = "Phone number is required"
      } else if (!/^[\d\s\+\-\(\)]{7,20}$/.test(formData.phone)) {
        errors.phone = "Enter a valid phone number"
      }
    }

    if (currentStep === 2) {
      if (!formData.country.trim()) errors.country = "Country is required"
      if (!formData.address.trim()) errors.address = "Street address is required"
      if (!formData.city.trim()) errors.city = "City is required"
      if (!formData.state.trim()) errors.state = "State/Province is required"
      if (!formData.postalCode.trim()) errors.postalCode = "Postal code is required"
    }

    if (currentStep === 3) {
      if (!formData.taxId.trim()) {
        errors.taxId = "Tax ID / SSN / National ID is required"
      } else if (formData.taxId.trim().length < 4) {
        errors.taxId = "This doesn't look like a valid ID number"
      }
      if (!formData.idNumber.trim()) errors.idNumber = "ID number is required"
    }

    if (currentStep === 6) {
      if (formData.password.length < 8) {
        errors.password = "Password must be at least 8 characters"
      } else if (!/[A-Z]/.test(formData.password) || !/[0-9]/.test(formData.password)) {
        errors.password = "Include at least one uppercase letter and one number"
      }
      if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "Passwords do not match"
      }
      if (!formData.agreeTerms) errors.agreeTerms = "You must agree to continue"
    }

    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const next = () => {
    console.log("[Signup] Validating step", step)
    if (validateStep(step)) {
      console.log("[Signup] Step valid, moving to next")
      setStep((s) => Math.min(s + 1, steps.length))
    } else {
      console.warn("[Signup] Step invalid, blocked from advancing")
    }
  }

  const back = () => {
    setFieldErrors({})
    setStep((s) => Math.max(s - 1, 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("[Signup] handleSubmit fired. Current step:", step)

    if (step !== steps.length) {
      console.warn("[Signup] Submit blocked — not on final step yet.")
      return
    }

    if (!validateStep(6)) {
      console.warn("[Signup] Final step validation failed", fieldErrors)
      return
    }

    console.log("[Signup] All validation passed. Calling signup() with email:", formData.email)
    setSubmitting(true)
    setSubmitError("")

    try {
      const { password, confirmPassword, ...profileData } = formData
      const user = await signup(formData.email, formData.password, profileData)
      console.log("[Signup] signup() resolved successfully. Firebase UID:", user?.uid)
      setSubmitting(false)
      setShowSuccess(true)
    } catch (err) {
      console.error("[Signup] signup() threw an error:")
      console.error("  code:", err.code)
      console.error("  message:", err.message)
      console.error("  full error object:", err)

      setSubmitError(
        err.code === "auth/email-already-in-use"
          ? "An account with this email already exists."
          : err.code === "auth/invalid-api-key"
          ? "Configuration error: invalid Firebase API key. Check your .env file."
          : err.code === "auth/operation-not-allowed"
          ? "Email/Password sign-in is not enabled in Firebase console."
          : err.code === "auth/weak-password"
          ? "Password is too weak."
          : err.code === "auth/invalid-email"
          ? "Invalid email address."
          : `Something went wrong (${err.code || "unknown error"}). Check console for details.`
      )
      setSubmitting(false)
    }
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-navy/15 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
  const errorInputClass = "w-full px-4 py-3 rounded-xl border border-red-400 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all"
  const labelClass = "block text-sm font-medium text-charcoal mb-1.5"
  const selectClass = inputClass + " bg-white"

  const fieldClass = (field) => (fieldErrors[field] ? errorInputClass : inputClass)

  const FieldError = ({ field }) =>
    fieldErrors[field] ? <p className="text-red-500 text-xs mt-1">{fieldErrors[field]}</p> : null

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
            <span className="text-navy font-bold text-sm">IV</span>
          </div>
          <span className="text-xl font-bold text-navy">Imperial Vault</span>
        </Link>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>Step {step} of {steps.length}</span>
            <span>{steps[step - 1]}</span>
          </div>
          <div className="h-1.5 bg-navy/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold rounded-full transition-all duration-300"
              style={{ width: `${(step / steps.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-navy/10 rounded-3xl p-8 md:p-10 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Step 1: Personal Info */}
            {step === 1 && (
              <>
                <h1 className="text-2xl font-bold text-navy mb-1">Personal Information</h1>
                <p className="text-slate-500 text-sm mb-5">Tell us a bit about yourself</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>First Name</label>
                    <input autoComplete="given-name" className={fieldClass("firstName")} placeholder="John" value={formData.firstName} onChange={(e) => update("firstName", e.target.value)} />
                    <FieldError field="firstName" />
                  </div>
                  <div>
                    <label className={labelClass}>Last Name</label>
                    <input autoComplete="family-name" className={fieldClass("lastName")} placeholder="Doe" value={formData.lastName} onChange={(e) => update("lastName", e.target.value)} />
                    <FieldError field="lastName" />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input type="date" className={fieldClass("dob")} value={formData.dob} onChange={(e) => update("dob", e.target.value)} />
                  <FieldError field="dob" />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input type="email" autoComplete="email" className={fieldClass("email")} placeholder="you@example.com" value={formData.email} onChange={(e) => update("email", e.target.value)} />
                  <FieldError field="email" />
                </div>
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <input type="tel" autoComplete="tel" className={fieldClass("phone")} placeholder="+1 (555) 000-0000" value={formData.phone} onChange={(e) => update("phone", e.target.value)} />
                  <FieldError field="phone" />
                </div>
              </>
            )}

            {/* Step 2: Address */}
            {step === 2 && (
              <>
                <h1 className="text-2xl font-bold text-navy mb-1">Residential Address</h1>
                <p className="text-slate-500 text-sm mb-5">We're required to verify where you live</p>
                <div>
                  <label className={labelClass}>Country of Residence</label>
                  <input autoComplete="country-name" className={fieldClass("country")} placeholder="Nigeria" value={formData.country} onChange={(e) => update("country", e.target.value)} />
                  <FieldError field="country" />
                </div>
                <div>
                  <label className={labelClass}>Street Address</label>
                  <input autoComplete="street-address" className={fieldClass("address")} placeholder="123 Broad Street" value={formData.address} onChange={(e) => update("address", e.target.value)} />
                  <FieldError field="address" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>City</label>
                    <input autoComplete="address-level2" className={fieldClass("city")} placeholder="Lagos" value={formData.city} onChange={(e) => update("city", e.target.value)} />
                    <FieldError field="city" />
                  </div>
                  <div>
                    <label className={labelClass}>State / Province</label>
                    <input autoComplete="address-level1" className={fieldClass("state")} placeholder="Lagos State" value={formData.state} onChange={(e) => update("state", e.target.value)} />
                    <FieldError field="state" />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input autoComplete="postal-code" className={fieldClass("postalCode")} placeholder="100001" value={formData.postalCode} onChange={(e) => update("postalCode", e.target.value)} />
                  <FieldError field="postalCode" />
                </div>
              </>
            )}

            {/* Step 3: Identity */}
            {step === 3 && (
              <>
                <h1 className="text-2xl font-bold text-navy mb-1">Identity Verification</h1>
                <p className="text-slate-500 text-sm mb-5">Required by financial regulations (KYC)</p>
                <div>
                  <label className={labelClass}>Tax ID / SSN / National ID Number</label>
                  <input className={fieldClass("taxId")} placeholder="XXX-XX-XXXX" value={formData.taxId} onChange={(e) => update("taxId", e.target.value)} />
                  <FieldError field="taxId" />
                </div>
                <div>
                  <label className={labelClass}>Government-Issued ID Type</label>
                  <select className={selectClass} value={formData.idType} onChange={(e) => update("idType", e.target.value)}>
                    <option>Passport</option>
                    <option>Driver's License</option>
                    <option>National ID Card</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>ID Number</label>
                  <input className={fieldClass("idNumber")} placeholder="Document number" value={formData.idNumber} onChange={(e) => update("idNumber", e.target.value)} />
                  <FieldError field="idNumber" />
                </div>
                <p className="text-xs text-slate-400">
                  You'll be asked to upload a photo of this document after account creation.
                </p>
              </>
            )}

            {/* Step 4: Financial Profile */}
            {step === 4 && (
              <>
                <h1 className="text-2xl font-bold text-navy mb-1">Employment & Financial Profile</h1>
                <p className="text-slate-500 text-sm mb-5">Helps us tailor suitable investment options</p>
                <div>
                  <label className={labelClass}>Employment Status</label>
                  <select className={selectClass} value={formData.employmentStatus} onChange={(e) => update("employmentStatus", e.target.value)}>
                    <option>Employed</option>
                    <option>Self-Employed</option>
                    <option>Business Owner</option>
                    <option>Retired</option>
                    <option>Student</option>
                    <option>Unemployed</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Employer Name</label>
                    <input autoComplete="organization" className={inputClass} placeholder="Company Inc." value={formData.employer} onChange={(e) => update("employer", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>Occupation</label>
                    <input className={inputClass} placeholder="Software Engineer" value={formData.occupation} onChange={(e) => update("occupation", e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Annual Income</label>
                  <select className={selectClass} value={formData.annualIncome} onChange={(e) => update("annualIncome", e.target.value)}>
                    <option>Under $50,000</option>
                    <option>$50,000 - $100,000</option>
                    <option>$100,000 - $250,000</option>
                    <option>$250,000 - $1,000,000</option>
                    <option>Over $1,000,000</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Net Worth</label>
                  <select className={selectClass} value={formData.netWorth} onChange={(e) => update("netWorth", e.target.value)}>
                    <option>Under $100,000</option>
                    <option>$100,000 - $500,000</option>
                    <option>$500,000 - $1,000,000</option>
                    <option>$1,000,000 - $5,000,000</option>
                    <option>Over $5,000,000</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Primary Source of Funds</label>
                  <select className={selectClass} value={formData.sourceOfFunds} onChange={(e) => update("sourceOfFunds", e.target.value)}>
                    <option>Employment Income</option>
                    <option>Business Income</option>
                    <option>Inheritance</option>
                    <option>Investments</option>
                    <option>Savings</option>
                    <option>Other</option>
                  </select>
                </div>
              </>
            )}

            {/* Step 5: Investment Profile */}
            {step === 5 && (
              <>
                <h1 className="text-2xl font-bold text-navy mb-1">Investment Profile</h1>
                <p className="text-slate-500 text-sm mb-5">So we can match you with the right strategy</p>
                <div>
                  <label className={labelClass}>Investment Experience</label>
                  <select className={selectClass} value={formData.experience} onChange={(e) => update("experience", e.target.value)}>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                    <option>Professional</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Risk Tolerance</label>
                  <select className={selectClass} value={formData.riskTolerance} onChange={(e) => update("riskTolerance", e.target.value)}>
                    <option>Conservative</option>
                    <option>Moderate</option>
                    <option>Aggressive</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Primary Investment Goal</label>
                  <select className={selectClass} value={formData.goal} onChange={(e) => update("goal", e.target.value)}>
                    <option>Long-Term Growth</option>
                    <option>Retirement Planning</option>
                    <option>Income Generation</option>
                    <option>Capital Preservation</option>
                    <option>Short-Term Trading</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Account Type</label>
                  <select className={selectClass} value={formData.accountType} onChange={(e) => update("accountType", e.target.value)}>
                    <option>Individual</option>
                    <option>Joint</option>
                    <option>Retirement (IRA)</option>
                    <option>Corporate / Institutional</option>
                    <option>Trust</option>
                  </select>
                </div>
              </>
            )}

            {/* Step 6: Security & Agreements */}
            {step === 6 && (
              <>
                <h1 className="text-2xl font-bold text-navy mb-1">Secure Your Account</h1>
                <p className="text-slate-500 text-sm mb-5">Final step before verification</p>
                <div>
                  <label className={labelClass}>Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      className={(fieldErrors.password ? errorInputClass : inputClass) + " pr-12"}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => update("password", e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy transition-colors text-sm"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <FieldError field="password" />
                  <p className="text-xs text-slate-400 mt-1.5">At least 8 characters, one uppercase letter, one number</p>
                </div>
                <div>
                  <label className={labelClass}>Confirm Password</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    className={fieldClass("confirmPassword")}
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={(e) => update("confirmPassword", e.target.value)}
                  />
                  <FieldError field="confirmPassword" />
                </div>

                <label className="flex items-start gap-2 text-sm text-slate-500">
                  <input
                    type="checkbox"
                    className="mt-0.5 rounded border-navy/20 text-gold focus:ring-gold/30"
                    checked={formData.accreditedInvestor}
                    onChange={(e) => update("accreditedInvestor", e.target.checked)}
                  />
                  I certify that I qualify as an accredited investor (optional)
                </label>

                <div>
                  <label className="flex items-start gap-2 text-sm text-slate-500">
                    <input
                      type="checkbox"
                      className="mt-0.5 rounded border-navy/20 text-gold focus:ring-gold/30"
                      checked={formData.agreeTerms}
                      onChange={(e) => update("agreeTerms", e.target.checked)}
                    />
                    I agree to the{" "}
                    <a href="#" className="text-navy font-medium hover:text-gold transition-colors">Terms of Service</a>,{" "}
                    <a href="#" className="text-navy font-medium hover:text-gold transition-colors">Privacy Policy</a>, and{" "}
                    <a href="#" className="text-navy font-medium hover:text-gold transition-colors">Risk Disclosure</a>
                  </label>
                  <FieldError field="agreeTerms" />
                </div>

                {submitError && (
                  <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                    {submitError}
                  </p>
                )}
              </>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center gap-3 pt-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={back}
                  className="flex-1 px-5 py-3.5 rounded-full border border-navy/20 text-navy font-semibold hover:bg-navy/5 transition-colors"
                >
                  Back
                </button>
              )}
              {step < steps.length ? (
                <button
                  type="button"
                  onClick={next}
                  className="flex-1 px-5 py-3.5 rounded-full bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-5 py-3.5 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors disabled:opacity-50"
                >
                  {submitting ? "Creating Account..." : "Create Account"}
                </button>
              )}
            </div>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-navy font-semibold hover:text-gold transition-colors">
            Log in
          </Link>
        </p>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl mx-auto">
              ✓
            </div>
            <h2 className="text-2xl font-bold text-navy mt-5">Account Created Successfully!</h2>
            <p className="text-slate-500 text-sm mt-2">
              Welcome to Imperial Vault, {formData.firstName}. Please sign in with your new credentials to continue.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full mt-6 px-6 py-3.5 rounded-full bg-gold text-navy font-semibold hover:bg-gold-light transition-colors"
            >
              Go to Login
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Signup