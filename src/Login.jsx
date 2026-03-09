import { useState } from "react";

const testAccounts = [
  { email: "admin@example.com", password: "123456", role: "Администратор" },
  { email: "user@example.com", password: "password", role: "Пользователь" },
  { email: "student@example.com", password: "student123", role: "Студент" },
];

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const found = testAccounts.find(
      (a) => a.email === email && a.password === password
    );
    if (found) { setError(""); onLogin(found); }
    else setError("Логин же сырсөз туура эмес!");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.iconWrap}>🔒</div>
        <h1 style={styles.title}>Авторизация</h1>
        <p style={styles.subtitle}>Войдите в свой аккаунт</p>

        <input style={styles.input} type="email" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} />

        <input style={styles.input} type="password" placeholder="Сырсөз"
          value={password} onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()} />

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.btn} onClick={handleLogin}>Войти</button>

        <div style={styles.testBox}>
          <p style={styles.testTitle}>Тестовые аккаунты:</p>
          {testAccounts.map((a) => (
            <p key={a.email} style={styles.testItem}
              onClick={() => { setEmail(a.email); setPassword(a.password); setError(""); }}>
              {a.email} / {a.password}
            </p>
          ))}
        </div>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>
    </div>
  );
}

const styles = {
  page: { minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
    background:"linear-gradient(135deg,#667eea,#a855f7,#ec4899)", fontFamily:"Nunito,sans-serif" },
  card: { background:"white", borderRadius:24, padding:"40px 36px", width:"100%", maxWidth:400,
    boxShadow:"0 24px 60px rgba(100,60,200,0.25)", display:"flex", flexDirection:"column",
    alignItems:"center", gap:12 },
  iconWrap: { fontSize:48, marginBottom:4 },
  title: { fontSize:26, fontWeight:800, color:"#6c47ff" },
  subtitle: { fontSize:14, color:"#999", marginBottom:8 },
  input: { width:"100%", padding:"12px 16px", borderRadius:12, border:"1.5px solid #d0d7ff",
    fontSize:15, outline:"none", fontFamily:"Nunito,sans-serif" },
  btn: { width:"100%", padding:14, borderRadius:12, border:"none",
    background:"linear-gradient(135deg,#667eea,#a855f7)", color:"white",
    fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"Nunito,sans-serif" },
  error: { color:"#ff6b6b", fontSize:13, alignSelf:"flex-start" },
  testBox: { width:"100%", background:"#f5f5ff", borderRadius:12, padding:"14px 16px" },
  testTitle: { fontSize:13, fontWeight:700, color:"#888", marginBottom:6 },
  testItem: { fontSize:12, color:"#7c5ce8", cursor:"pointer", padding:"2px 0", fontWeight:600 },
};