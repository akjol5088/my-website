export default function Dashboard({ user, onLogout }) {
  const userId = user.email === "admin@example.com" ? 1
    : user.email === "user@example.com" ? 2 : 3;

  const cards = [
    { icon:"👤", title:"Профиль", value:`ID: ${userId}`, sub:"Личные данные пользователя" },
    { icon:"📊", title:"Статистика", value:"Активен", sub:"Последний вход: сейчас" },
    { icon:"⚙️", title:"Настройки", value:"Доступно", sub:"Управление аккаунтом" },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.avatar}>{user.email[0].toUpperCase()}</div>
            <div>
              <h2 style={styles.welcomeText}>Добро пожаловать, {user.role}!</h2>
              <p style={styles.emailText}>{user.email}</p>
            </div>
          </div>
          <button style={styles.logoutBtn} onClick={onLogout}>🚪 Выйти</button>
        </div>

        {cards.map((card, i) => (
          <div key={i} style={styles.card}>
            <div style={styles.cardLeft}>
              <div style={styles.cardIcon}>{card.icon}</div>
              <div>
                <p style={styles.cardTitle}>{card.title}</p>
                <p style={styles.cardValue}>{card.value}</p>
              </div>
            </div>
            <p style={styles.cardSub}>{card.sub}</p>
          </div>
        ))}
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
      `}</style>
    </div>
  );
}

const styles = {
  page: { minHeight:"100vh", background:"linear-gradient(135deg,#667eea,#a855f7,#ec4899)",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontFamily:"Nunito,sans-serif", padding:20 },
  container: { background:"white", borderRadius:20, width:"100%", maxWidth:640,
    boxShadow:"0 24px 60px rgba(100,60,200,0.25)", overflow:"hidden" },
  header: { display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"20px 24px", borderBottom:"1px solid #f0f0f0" },
  headerLeft: { display:"flex", alignItems:"center", gap:14 },
  avatar: { width:46, height:46, borderRadius:"50%",
    background:"linear-gradient(135deg,#667eea,#a855f7)", color:"white",
    display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:20 },
  welcomeText: { fontSize:17, fontWeight:800, color:"#222" },
  emailText: { fontSize:13, color:"#888", marginTop:2 },
  logoutBtn: { padding:"9px 18px", borderRadius:10, border:"none",
    background:"linear-gradient(135deg,#f5576c,#f093fb)", color:"white",
    fontWeight:700, fontSize:14, cursor:"pointer" },
  card: { padding:"22px 24px", borderBottom:"1px solid #f0f2ff" },
  cardLeft: { display:"flex", alignItems:"center", gap:16, marginBottom:8 },
  cardIcon: { width:44, height:44, borderRadius:12, background:"#f0f2ff",
    display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 },
  cardTitle: { fontSize:14, color:"#888", fontWeight:600 },
  cardValue: { fontSize:18, fontWeight:800, color:"#222", marginTop:2 },
  cardSub: { fontSize:13, color:"#aaa", paddingLeft:60 },
};