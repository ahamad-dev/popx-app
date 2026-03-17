import { useState } from "react";

const theme = {
  purple: "#6C31F5",
  purpleLight: "#C4B5FD",
  purplePale: "#EDE9FE",
  black: "#1A1A2E",
  gray: "#6B7280",
  border: "#E5E7EB",
  white: "#FFFFFF",
};

const appStyle = {
  minHeight: "100vh",
  background: "#0f0f0f",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
};

const phoneStyle = {
  width: 375,
  minHeight: 700,
  background: theme.white,
  borderRadius: 24,
  overflow: "hidden",
  boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
  display: "flex",
  flexDirection: "column",
  position: "relative",
};

// ─── Shared FloatingInput — defined at module level to avoid re-mounting ──────
function FloatingInput({ label, value, onChange, type = "text", hasError, errorMsg }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: hasError ? 4 : 18 }}>
      <div style={{ position: "relative" }}>
        <label style={{
          position: "absolute",
          top: focused || value ? -10 : 14,
          left: 12,
          fontSize: focused || value ? 11 : 14,
          color: hasError ? "#EF4444" : focused || value ? theme.purple : theme.gray,
          background: hasError ? "#FFF5F5" : theme.white,
          padding: "0 4px",
          transition: "all 0.15s ease",
          pointerEvents: "none",
          fontWeight: focused || value ? 600 : 400,
          zIndex: 1,
        }}>
          {label}
        </label>
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            padding: "14px 16px",
            boxSizing: "border-box",
            border: `1.5px solid ${hasError ? "#EF4444" : focused ? theme.purple : theme.border}`,
            borderRadius: 8,
            fontSize: 14,
            outline: "none",
            color: theme.black,
            background: hasError ? "#FFF5F5" : theme.white,
            transition: "border-color 0.15s",
          }}
        />
      </div>
      {hasError && errorMsg && (
        <p style={{ margin: "3px 0 10px 2px", fontSize: 11, color: "#EF4444", display: "flex", alignItems: "center", gap: 3 }}>
          ⚠ {errorMsg}
        </p>
      )}
    </div>
  );
}

// ─── Welcome Screen ───────────────────────────────────────────────────────────
function WelcomeScreen({ onCreateAccount, onLogin }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 700 }}>
      <div style={{
        flex: 1,
        background: `linear-gradient(160deg, ${theme.purplePale} 0%, #fff 60%)`,
        display: "flex", alignItems: "center", justifyContent: "center", padding: 32,
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: theme.purple, margin: "0 auto 16px",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 12px 32px ${theme.purple}55`,
          }}>
            <span style={{ fontSize: 32 }}>✦</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: 4, color: theme.purple, textTransform: "uppercase" }}>PopX</span>
        </div>
      </div>

      <div style={{ padding: "32px 24px 40px" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.black, margin: "0 0 8px", lineHeight: 1.2 }}>Welcome to PopX</h1>
        <p style={{ fontSize: 14, color: theme.gray, margin: "0 0 28px", lineHeight: 1.6 }}>
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>
        <button
          onClick={onCreateAccount}
          style={{
            width: "100%", padding: "16px", borderRadius: 10, border: "none",
            background: theme.purple, color: theme.white, fontSize: 15, fontWeight: 700,
            cursor: "pointer", marginBottom: 12,
            boxShadow: `0 8px 24px ${theme.purple}44`, transition: "transform 0.1s",
          }}
          onMouseDown={e => e.currentTarget.style.transform = "scale(0.98)"}
          onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
        >
          Create Account
        </button>
        <button
          onClick={onLogin}
          style={{
            width: "100%", padding: "16px", borderRadius: 10, border: "none",
            background: theme.purplePale, color: theme.purple, fontSize: 15, fontWeight: 700,
            cursor: "pointer", transition: "transform 0.1s",
          }}
          onMouseDown={e => e.currentTarget.style.transform = "scale(0.98)"}
          onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

// ─── Login Screen ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin, onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div style={{ padding: "40px 24px 32px", display: "flex", flexDirection: "column", minHeight: 700 }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", cursor: "pointer",
        color: theme.gray, fontSize: 22, padding: 0, marginBottom: 24, alignSelf: "flex-start",
      }}>←</button>

      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.black, margin: "0 0 8px", lineHeight: 1.2 }}>
        Signin to your<br />PopX account
      </h1>
      <p style={{ fontSize: 14, color: theme.gray, margin: "0 0 32px", lineHeight: 1.6 }}>
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <FloatingInput label="Email Address" value={email} onChange={setEmail} type="email" />
      <FloatingInput label="Password" value={password} onChange={setPassword} type="password" />

      <button
        onClick={onLogin}
        style={{
          width: "100%", padding: "16px", borderRadius: 10, border: "none",
          background: email && password ? theme.purple : "#D1D5DB",
          color: theme.white, fontSize: 15, fontWeight: 700, cursor: "pointer",
          marginTop: 8, transition: "background 0.2s",
          boxShadow: email && password ? `0 8px 24px ${theme.purple}44` : "none",
        }}
      >
        Login
      </button>
    </div>
  );
}

// ─── Register Screen ──────────────────────────────────────────────────────────
function RegisterScreen({ onRegister, onBack }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "", company: "", agency: "yes" });
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);

  const update = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    // Clear individual error as user fixes it
    if (errors[key]) setErrors(e => ({ ...e, [key]: "" }));
  };

  const validate = (f) => {
    const e = {};
    if (!f.name.trim()) e.name = "Full Name is required";
    if (!f.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{7,15}$/.test(f.phone.replace(/[\s\-+()]/g, ""))) e.phone = "Enter a valid phone number";
    if (!f.email.trim()) e.email = "Email address is required";
    else if (!/\S+@\S+\.\S+/.test(f.email)) e.email = "Enter a valid email address";
    if (!f.password.trim()) e.password = "Password is required";
    else if (f.password.length < 6) e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = () => {
    setAttempted(true);
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length === 0) onRegister();
  };

  const totalErrors = Object.keys(errors).length;

  return (
    <div style={{ padding: "40px 24px 32px", display: "flex", flexDirection: "column", minHeight: 700 }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", cursor: "pointer",
        color: theme.gray, fontSize: 22, padding: 0, marginBottom: 24, alignSelf: "flex-start",
      }}>←</button>

      <h1 style={{ fontSize: 28, fontWeight: 800, color: theme.black, margin: "0 0 20px", lineHeight: 1.2 }}>
        Create your<br />PopX account
      </h1>

      {attempted && totalErrors > 0 && (
        <div style={{
          background: "#FFF5F5", border: "1.5px solid #FECACA", borderRadius: 10,
          padding: "11px 14px", marginBottom: 16,
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <span style={{ fontSize: 16 }}>⚠️</span>
          <p style={{ margin: 0, fontSize: 12, color: "#DC2626", fontWeight: 500 }}>
            {totalErrors === 1
              ? "Please fill in the missing required field."
              : `Please fill in all ${totalErrors} required fields to continue.`}
          </p>
        </div>
      )}

      <FloatingInput
        label="Full Name*" value={form.name} onChange={v => update("name", v)}
        hasError={attempted && !!errors.name} errorMsg={errors.name}
      />
      <FloatingInput
        label="Phone number*" value={form.phone} onChange={v => update("phone", v)} type="tel"
        hasError={attempted && !!errors.phone} errorMsg={errors.phone}
      />
      <FloatingInput
        label="Email address*" value={form.email} onChange={v => update("email", v)} type="email"
        hasError={attempted && !!errors.email} errorMsg={errors.email}
      />
      <FloatingInput
        label="Password*" value={form.password} onChange={v => update("password", v)} type="password"
        hasError={attempted && !!errors.password} errorMsg={errors.password}
      />
      <FloatingInput
        label="Company name" value={form.company} onChange={v => update("company", v)}
        hasError={false}
      />

      <div style={{ marginBottom: 24 }}>
        <p style={{ fontSize: 13, color: theme.gray, margin: "0 0 10px" }}>Are you an Agency?*</p>
        <div style={{ display: "flex", gap: 24 }}>
          {["yes", "no"].map(opt => (
            <label key={opt} onClick={() => update("agency", opt)}
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <div style={{
                width: 20, height: 20, borderRadius: "50%",
                border: `2px solid ${form.agency === opt ? theme.purple : theme.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "border-color 0.15s",
              }}>
                {form.agency === opt && <div style={{ width: 10, height: 10, borderRadius: "50%", background: theme.purple }} />}
              </div>
              <span style={{ fontSize: 14, color: theme.black, textTransform: "capitalize" }}>{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        style={{
          width: "100%", padding: "16px", borderRadius: 10, border: "none",
          background: theme.purple, color: theme.white, fontSize: 15, fontWeight: 700,
          cursor: "pointer", boxShadow: `0 8px 24px ${theme.purple}44`, transition: "transform 0.1s",
        }}
        onMouseDown={e => e.currentTarget.style.transform = "scale(0.98)"}
        onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
      >
        Create Account
      </button>
    </div>
  );
}

// ─── Logout Modal ─────────────────────────────────────────────────────────────
function LogoutModal({ onConfirm, onCancel }) {
  return (
    <div style={{
      position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)",
      display: "flex", alignItems: "flex-end", justifyContent: "center",
      zIndex: 100, borderRadius: 24,
    }}>
      <div style={{
        background: theme.white, borderRadius: "20px 20px 0 0",
        padding: "28px 24px 36px", width: "100%", boxSizing: "border-box",
        boxShadow: "0 -8px 40px rgba(0,0,0,0.15)",
      }}>
        <div style={{ width: 40, height: 4, background: theme.border, borderRadius: 2, margin: "0 auto 24px" }} />
        <div style={{
          width: 56, height: 56, borderRadius: "50%", background: "#FEF2F2",
          display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px",
        }}>
          <span style={{ fontSize: 26 }}>🚪</span>
        </div>
        <h3 style={{ textAlign: "center", fontSize: 18, fontWeight: 800, color: theme.black, margin: "0 0 8px" }}>Logout?</h3>
        <p style={{ textAlign: "center", fontSize: 14, color: theme.gray, margin: "0 0 28px", lineHeight: 1.5 }}>
          Are you sure you want to logout<br />from your PopX account?
        </p>
        <button
          onClick={onConfirm}
          style={{
            width: "100%", padding: "15px", borderRadius: 10, border: "none",
            background: "#EF4444", color: theme.white, fontSize: 15, fontWeight: 700,
            cursor: "pointer", marginBottom: 10,
          }}
        >
          Yes, Logout
        </button>
        <button
          onClick={onCancel}
          style={{
            width: "100%", padding: "15px", borderRadius: 10, border: "none",
            background: theme.purplePale, color: theme.purple, fontSize: 15, fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── Account Screen ───────────────────────────────────────────────────────────
function AccountScreen({ onLogout }) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const menuItems = ["Edit Profile", "Change Password", "Notifications", "Privacy", "Help & Support", "Logout"];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: 700, position: "relative" }}>
      <div style={{ padding: "40px 24px 20px", borderBottom: `1px solid ${theme.border}` }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.black, margin: "0 0 20px" }}>Account Settings</h2>
        <div style={{
          border: `1px solid ${theme.border}`, borderRadius: 12, padding: 20,
          display: "flex", gap: 16, alignItems: "center",
        }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              width: 64, height: 64, borderRadius: "50%",
              background: `linear-gradient(135deg, ${theme.purpleLight}, ${theme.purple})`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ fontSize: 24 }}>👩</span>
            </div>
            <div style={{
              position: "absolute", bottom: 0, right: 0, width: 22, height: 22,
              borderRadius: "50%", background: theme.purple,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `2px solid ${theme.white}`,
            }}>
              <span style={{ fontSize: 10 }}>📷</span>
            </div>
          </div>
          <div>
            <p style={{ margin: "0 0 4px", fontWeight: 700, fontSize: 16, color: theme.black }}>Marry Doe</p>
            <p style={{ margin: 0, fontSize: 13, color: theme.gray }}>Marry@Gmail.Com</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 24px", borderBottom: `1px dashed ${theme.border}` }}>
        <p style={{ margin: 0, fontSize: 14, color: theme.gray, lineHeight: 1.6 }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div style={{ padding: "8px 24px", flex: 1 }}>
        {menuItems.map((item, i) => (
          <div
            key={i}
            onClick={() => item === "Logout" && setShowLogoutModal(true)}
            style={{
              padding: "16px 0", borderBottom: `1px solid ${theme.border}`,
              display: "flex", justifyContent: "space-between", alignItems: "center",
              cursor: "pointer",
            }}
          >
            <span style={{
              fontSize: 14,
              color: item === "Logout" ? "#EF4444" : theme.black,
              fontWeight: item === "Logout" ? 700 : 400,
            }}>{item}</span>
            <span style={{ color: item === "Logout" ? "#EF4444" : theme.gray, fontSize: 16 }}>›</span>
          </div>
        ))}
      </div>

      {showLogoutModal && (
        <LogoutModal onConfirm={onLogout} onCancel={() => setShowLogoutModal(false)} />
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("welcome");

  const renderScreen = () => {
    switch (screen) {
      case "welcome":
        return <WelcomeScreen onCreateAccount={() => setScreen("register")} onLogin={() => setScreen("login")} />;
      case "login":
        return <LoginScreen onLogin={() => setScreen("account")} onBack={() => setScreen("welcome")} />;
      case "register":
        return <RegisterScreen onRegister={() => setScreen("account")} onBack={() => setScreen("welcome")} />;
      case "account":
        return <AccountScreen onLogout={() => setScreen("welcome")} />;
      default:
        return null;
    }
  };

  return (
    <div style={appStyle}>
      <div style={phoneStyle}>
        <div style={{
          position: "absolute", inset: 0,
          opacity: screen !== "welcome" ? 0 : 1,
          transition: "opacity 0.3s ease", pointerEvents: "none",
          background: `linear-gradient(160deg, ${theme.purplePale} 0%, transparent 50%)`,
          zIndex: 0,
        }} />
        <div style={{ position: "relative", zIndex: 1, flex: 1, display: "flex", flexDirection: "column" }}>
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
