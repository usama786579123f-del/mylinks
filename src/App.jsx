import { useState, useEffect } from "react";

const THEMES = {
  dark: { name:"Dark", bg:"linear-gradient(135deg,#0a0a0f 0%,#1a0a2e 100%)", card:"rgba(255,255,255,0.06)", accent:"#7c5cfc", accent2:"#c084fc", border:"rgba(255,255,255,0.1)", text:"#f0f0f5", sub:"#9090a8" },
  purple: { name:"Purple Galaxy", bg:"linear-gradient(135deg,#1a0a2e 0%,#2d1b4e 50%,#1a0a2e 100%)", card:"rgba(255,255,255,0.08)", accent:"#c084fc", accent2:"#e879f9", border:"rgba(192,132,252,0.2)", text:"#f0f0f5", sub:"#c084fc" },
  blue: { name:"Ocean", bg:"linear-gradient(135deg,#0a1628 0%,#0f2744 50%,#0a1628 100%)", card:"rgba(255,255,255,0.06)", accent:"#4fa8d8", accent2:"#7dd3fc", border:"rgba(79,168,216,0.2)", text:"#f0f0f5", sub:"#7dd3fc" },
  green: { name:"Forest", bg:"linear-gradient(135deg,#0a1a0a 0%,#0f2e0f 50%,#0a1a0a 100%)", card:"rgba(255,255,255,0.06)", accent:"#22c55e", accent2:"#86efac", border:"rgba(34,197,94,0.2)", text:"#f0f0f5", sub:"#86efac" },
  red: { name:"Fire", bg:"linear-gradient(135deg,#1a0a0a 0%,#3a1010 50%,#1a0a0a 100%)", card:"rgba(255,255,255,0.06)", accent:"#ef4444", accent2:"#fca5a5", border:"rgba(239,68,68,0.2)", text:"#f0f0f5", sub:"#fca5a5" },
  gold: { name:"Gold", bg:"linear-gradient(135deg,#1a1500 0%,#2e2500 50%,#1a1500 100%)", card:"rgba(255,255,255,0.06)", accent:"#ffd166", accent2:"#fde68a", border:"rgba(255,209,102,0.2)", text:"#f0f0f5", sub:"#fde68a" },
  neon: { name:"Neon", bg:"linear-gradient(135deg,#000510 0%,#001a0a 50%,#000510 100%)", card:"rgba(0,255,128,0.05)", accent:"#00ff88", accent2:"#00ffcc", border:"rgba(0,255,136,0.2)", text:"#f0f0f5", sub:"#00ff88" },
  sunset: { name:"Sunset", bg:"linear-gradient(135deg,#1a0a00 0%,#2e1500 50%,#1a0008 100%)", card:"rgba(255,255,255,0.06)", accent:"#f97316", accent2:"#fb923c", border:"rgba(249,115,22,0.2)", text:"#f0f0f5", sub:"#fb923c" },
  midnight: { name:"Midnight", bg:"linear-gradient(135deg,#000010 0%,#080820 50%,#000010 100%)", card:"rgba(255,255,255,0.04)", accent:"#6366f1", accent2:"#818cf8", border:"rgba(99,102,241,0.2)", text:"#e0e0ff", sub:"#818cf8" },
  rose: { name:"Rose", bg:"linear-gradient(135deg,#1a0010 0%,#2e0020 50%,#1a0010 100%)", card:"rgba(255,255,255,0.06)", accent:"#f43f5e", accent2:"#fb7185", border:"rgba(244,63,94,0.2)", text:"#f0f0f5", sub:"#fb7185" },
  cyan: { name:"Cyan", bg:"linear-gradient(135deg,#001a1a 0%,#002e2e 50%,#001a1a 100%)", card:"rgba(255,255,255,0.06)", accent:"#06b6d4", accent2:"#67e8f9", border:"rgba(6,182,212,0.2)", text:"#f0f0f5", sub:"#67e8f9" },
  white: { name:"Clean White", bg:"linear-gradient(135deg,#f8f8ff 0%,#f0f0ff 100%)", card:"rgba(0,0,0,0.04)", accent:"#7c5cfc", accent2:"#c084fc", border:"rgba(0,0,0,0.1)", text:"#1a1a2e", sub:"#6b6b80" },
};

const SOCIAL_ICONS = {
  instagram: { emoji:"📸", label:"Instagram", placeholder:"instagram.com/username" },
  youtube: { emoji:"▶️", label:"YouTube", placeholder:"youtube.com/channel" },
  tiktok: { emoji:"🎵", label:"TikTok", placeholder:"tiktok.com/@username" },
  twitter: { emoji:"🐦", label:"Twitter/X", placeholder:"twitter.com/username" },
  facebook: { emoji:"📘", label:"Facebook", placeholder:"facebook.com/username" },
  whatsapp: { emoji:"💬", label:"WhatsApp", placeholder:"wa.me/923001234567" },
  linkedin: { emoji:"💼", label:"LinkedIn", placeholder:"linkedin.com/in/username" },
  github: { emoji:"🐙", label:"GitHub", placeholder:"github.com/username" },
  website: { emoji:"🌐", label:"Website", placeholder:"yourwebsite.com" },
  email: { emoji:"📧", label:"Email", placeholder:"mailto:you@email.com" },
};

function generateQR(text) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}&bgcolor=0a0a0f&color=7c5cfc`;
}

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [viewUsername, setViewUsername] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("ml_user");
    if (saved) { try { setUser(JSON.parse(saved)); } catch {} }
    const path = window.location.pathname.slice(1);
    if (path && path !== "dashboard") { setViewUsername(path); setPage("view"); }
  }, []);

  function handleLogin(u) { setUser(u); setPage("dashboard"); }
  function handleLogout() { localStorage.removeItem("ml_user"); setUser(null); setPage("home"); }

  if (page === "view" && viewUsername) return <ViewPage username={viewUsername} />;
  if (page === "dashboard" && user) return <Dashboard user={user} onLogout={handleLogout} />;
  if (page === "login") return <AuthPage onLogin={handleLogin} onBack={() => setPage("home")} />;
  return <HomePage onGetStarted={() => setPage("login")} />;
}

function HomePage({ onGetStarted }) {
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#0a0a0f 0%,#1a0a2e 50%,#0a0a0f 100%)",fontFamily:"Inter,sans-serif",color:"#f0f0f5",overflow:"hidden",position:"relative"}}>
      <style>{`
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .float{animation:float 3s ease-in-out infinite}
        .fadeUp{animation:fadeUp 0.6s ease both}
      `}</style>
      <div style={{position:"absolute",top:"-10%",left:"30%",width:500,height:500,background:"radial-gradient(circle,rgba(124,92,252,0.15) 0%,transparent 70%)",pointerEvents:"none"}}/>
      <nav style={{padding:"20px 40px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",zIndex:1}}>
        <div style={{fontWeight:800,fontSize:22,background:"linear-gradient(135deg,#7c5cfc,#c084fc)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>🔗 MyLinks</div>
        <button onClick={onGetStarted} style={{background:"rgba(124,92,252,0.15)",border:"1px solid rgba(124,92,252,0.3)",borderRadius:10,padding:"8px 20px",color:"#c084fc",cursor:"pointer",fontSize:14,fontWeight:600,fontFamily:"Inter,sans-serif"}}>Sign In →</button>
      </nav>
      <div style={{maxWidth:900,margin:"0 auto",padding:"80px 24px",textAlign:"center",position:"relative",zIndex:1}} className="fadeUp">
        <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(124,92,252,0.1)",border:"1px solid rgba(124,92,252,0.2)",borderRadius:999,padding:"6px 16px",fontSize:13,color:"#c084fc",marginBottom:24}}>
          <span style={{width:6,height:6,borderRadius:"50%",background:"#22c55e",display:"inline-block",animation:"pulse 2s infinite"}}/>
          Free Forever — No Credit Card
        </div>
        <h1 style={{fontSize:"clamp(2.5rem,5vw,4rem)",fontWeight:800,lineHeight:1.1,marginBottom:20,letterSpacing:"-0.02em"}}>
          One Link for{" "}
          <span style={{background:"linear-gradient(135deg,#7c5cfc,#c084fc,#e879f9)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Everything You Share</span>
        </h1>
        <p style={{fontSize:18,color:"#9090a8",lineHeight:1.7,marginBottom:32,maxWidth:480,margin:"0 auto 32px"}}>
          Share all your social media, projects, and content in one beautiful page.
        </p>
        <button onClick={onGetStarted} style={{background:"linear-gradient(135deg,#7c5cfc,#c084fc)",color:"white",border:"none",borderRadius:12,padding:"14px 32px",fontSize:16,fontWeight:700,cursor:"pointer",boxShadow:"0 8px 30px rgba(124,92,252,0.4)",fontFamily:"Inter,sans-serif"}}>
          Create Your Page Free ✨
        </button>
        <div style={{display:"flex",gap:24,flexWrap:"wrap",justifyContent:"center",marginTop:32}}>
          {[["✅","Free forever"],["🎨","12 themes"],["📊","Analytics"],["📱","Mobile perfect"],["🔗","Unlimited links"],["⚡","Instant setup"]].map(([e,t])=>(
            <div key={t} style={{display:"flex",alignItems:"center",gap:6,fontSize:13,color:"#6b6b80"}}><span>{e}</span>{t}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthPage({ onLogin, onBack }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function getUsers() { try { return JSON.parse(localStorage.getItem("ml_users")||"[]"); } catch { return []; } }

  async function handle() {
    setError(""); setSuccess("");
    if (!email||!pass) { setError("Please fill all fields"); return; }
    setLoading(true);
    await new Promise(r=>setTimeout(r,700));
    const users = getUsers();
    if (mode==="register") {
      if (!name||!username) { setError("Please fill all fields"); setLoading(false); return; }
      if (username.length<3) { setError("Username must be 3+ characters"); setLoading(false); return; }
      if (!/^[a-z0-9_]+$/.test(username)) { setError("Username: lowercase letters, numbers, underscore only"); setLoading(false); return; }
      if (users.find(u=>u.username===username)) { setError("Username already taken"); setLoading(false); return; }
      if (users.find(u=>u.email===email)) { setError("Email already registered"); setLoading(false); return; }
      if (pass.length<6) { setError("Password must be 6+ characters"); setLoading(false); return; }
      const newUser = { id:Date.now(), name, username, email, pass, bio:"", theme:"dark", links:[], socials:{}, totalViews:0, createdAt:new Date().toISOString() };
      localStorage.setItem("ml_users", JSON.stringify([...users,newUser]));
      localStorage.setItem("ml_user", JSON.stringify(newUser));
      setSuccess("Account created! Welcome! 🎉");
      setTimeout(()=>onLogin(newUser), 1000);
    } else {
      const user = users.find(u=>(u.email===email||u.username===email)&&u.pass===pass);
      if (!user) { setError("Invalid email or password"); setLoading(false); return; }
      localStorage.setItem("ml_user", JSON.stringify(user));
      setSuccess(`Welcome back, ${user.name}! 👋`);
      setTimeout(()=>onLogin(user), 800);
    }
    setLoading(false);
  }

  const inp = {width:"100%",height:48,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:12,padding:"0 14px",color:"#f0f0f5",fontSize:14,outline:"none",fontFamily:"Inter,sans-serif",boxSizing:"border-box"};

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#0a0a0f,#1a0a2e,#0a0a0f)",display:"flex",alignItems:"center",justifyContent:"center",padding:20,fontFamily:"Inter,sans-serif"}}>
      <div style={{width:"100%",maxWidth:440,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:28,padding:"40px 36px",position:"relative"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:"linear-gradient(90deg,#7c5cfc,#c084fc,#e879f9)",borderRadius:"28px 28px 0 0"}}/>
        <button onClick={onBack} style={{background:"none",border:"none",color:"#6b6b80",cursor:"pointer",fontSize:13,marginBottom:24,display:"flex",alignItems:"center",gap:6,fontFamily:"Inter,sans-serif"}}>← Back</button>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:36,marginBottom:10}}>🔗</div>
          <h2 style={{fontSize:24,fontWeight:800,color:"#f0f0f5",marginBottom:6}}>{mode==="login"?"Welcome back!":"Join MyLinks"}</h2>
        </div>
        <div style={{display:"flex",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:12,padding:4,marginBottom:24}}>
          {["login","register"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);setError("");setSuccess("");}} style={{flex:1,height:38,border:"none",cursor:"pointer",borderRadius:9,fontWeight:700,fontSize:13,color:mode===m?"white":"#6b6b80",background:mode===m?"linear-gradient(135deg,#7c5cfc,#c084fc)":"transparent",fontFamily:"Inter,sans-serif"}}>
              {m==="login"?"Sign In":"Register"}
            </button>
          ))}
        </div>
        {error && <div style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:10,padding:"10px 14px",color:"#f87171",fontSize:13,marginBottom:16}}>{error}</div>}
        {success && <div style={{background:"rgba(34,197,94,0.1)",border:"1px solid rgba(34,197,94,0.2)",borderRadius:10,padding:"10px 14px",color:"#86efac",fontSize:13,marginBottom:16}}>{success}</div>}
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {mode==="register" && <>
            <input style={inp} placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)}/>
            <input style={inp} placeholder="Username (e.g. ahmed)" value={username} onChange={e=>setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g,""))}/>
          </>}
          <input style={inp} type="email" placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/>
          <div style={{position:"relative"}}>
            <input style={{...inp,paddingRight:44}} type={showPass?"text":"password"} placeholder="Password" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handle()}/>
            <button onClick={()=>setShowPass(!showPass)} style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"#6b6b80",cursor:"pointer",fontSize:16}}>{showPass?"🙈":"👁️"}</button>
          </div>
        </div>
        <button onClick={handle} disabled={loading} style={{width:"100%",height:50,border:"none",cursor:"pointer",borderRadius:12,fontWeight:700,fontSize:15,color:"white",background:loading?"rgba(124,92,252,0.4)":"linear-gradient(135deg,#7c5cfc,#c084fc)",marginTop:16,fontFamily:"Inter,sans-serif"}}>
          {loading?"Loading...":(mode==="login"?"Sign In →":"Create Free Account →")}
        </button>
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const [userData, setUserData] = useState(user);
  const [activeTab, setActiveTab] = useState("links");
  const [newLink, setNewLink] = useState({title:"",url:"",emoji:"🔗"});
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [dragIndex, setDragIndex] = useState(null);
  const [notification, setNotification] = useState("");

  function notify(msg) { setNotification(msg); setTimeout(()=>setNotification(""),2500); }

  function saveUser(updated) {
    const users = JSON.parse(localStorage.getItem("ml_users")||"[]");
    const newUsers = users.map(u=>u.id===updated.id?updated:u);
    localStorage.setItem("ml_users", JSON.stringify(newUsers));
    localStorage.setItem("ml_user", JSON.stringify(updated));
    setUserData(updated);
  }

  function addLink() {
    if (!newLink.title||!newLink.url) { notify("❌ Please fill title and URL"); return; }
    let url = newLink.url;
    if (!url.startsWith("http")) url = "https://"+url;
    const updated = {...userData, links:[...userData.links,{id:Date.now(),...newLink,url,clicks:0}]};
    saveUser(updated);
    setNewLink({title:"",url:"",emoji:"🔗"});
    notify("✅ Link added!");
  }

  function deleteLink(id) {
    saveUser({...userData, links:userData.links.filter(l=>l.id!==id)});
    notify("🗑️ Link deleted");
  }

  function toggleLink(id) {
    saveUser({...userData, links:userData.links.map(l=>l.id===id?{...l,hidden:!l.hidden}:l)});
  }

  function moveLink(from, to) {
    const links = [...userData.links];
    const [item] = links.splice(from,1);
    links.splice(to,0,item);
    saveUser({...userData,links});
  }

  function copyUrl() {
    navigator.clipboard.writeText(`${window.location.origin}/${userData.username}`);
    setCopied(true); setTimeout(()=>setCopied(false),2000);
    notify("📋 Link copied!");
  }

  const myUrl = `${window.location.origin}/${userData.username}`;
  const inp = {background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,padding:"10px 14px",color:"#f0f0f5",fontSize:14,outline:"none",fontFamily:"Inter,sans-serif",width:"100%",boxSizing:"border-box"};
  const tabs = [{id:"links",label:"🔗 Links"},{id:"profile",label:"👤 Profile"},{id:"socials",label:"📱 Socials"},{id:"themes",label:"🎨 Themes"},{id:"analytics",label:"📊 Analytics"},{id:"settings",label:"⚙️ Settings"}];

  return (
    <div style={{minHeight:"100vh",background:"#0a0a0f",fontFamily:"Inter,sans-serif",color:"#f0f0f5"}}>
      <style>{`
        @keyframes slideIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
        .tab-content{animation:fadeUp 0.3s ease both}
        .link-card:hover{border-color:rgba(124,92,252,0.4)!important;transform:translateY(-1px)}
      `}</style>

      {notification && (
        <div style={{position:"fixed",top:20,right:20,background:"rgba(124,92,252,0.9)",color:"white",padding:"10px 20px",borderRadius:12,fontSize:14,fontWeight:600,zIndex:1000,animation:"slideIn 0.3s ease",backdropFilter:"blur(10px)"}}>
          {notification}
        </div>
      )}

      <div style={{background:"rgba(255,255,255,0.03)",borderBottom:"1px solid rgba(255,255,255,0.08)",padding:"14px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:100,backdropFilter:"blur(20px)"}}>
        <div style={{fontWeight:800,fontSize:20,background:"linear-gradient(135deg,#7c5cfc,#c084fc)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>🔗 MyLinks</div>
        <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
          <button onClick={()=>setShowQR(!showQR)} style={{background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:8,padding:"6px 14px",color:"#9090a8",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif"}}>📲 QR</button>
          <span style={{fontSize:13,color:"#6b6b80"}}>Hi, {userData.name}!</span>
          <button onClick={onLogout} style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:8,padding:"6px 14px",color:"#f87171",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif"}}>Logout</button>
        </div>
      </div>

      {showQR && (
        <div onClick={()=>setShowQR(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#13131a",border:"1px solid rgba(255,255,255,0.1)",borderRadius:24,padding:32,textAlign:"center"}}>
            <h3 style={{marginBottom:16,fontSize:18,color:"#f0f0f5"}}>📲 Your QR Code</h3>
            <img src={generateQR(myUrl)} alt="QR" style={{borderRadius:12,width:200,height:200}}/>
            <p style={{color:"#6b6b80",fontSize:12,marginTop:12}}>{myUrl}</p>
            <button onClick={()=>setShowQR(false)} style={{marginTop:16,background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:10,padding:"8px 24px",color:"#f0f0f5",cursor:"pointer",fontFamily:"Inter,sans-serif"}}>Close</button>
          </div>
        </div>
      )}

      <div style={{maxWidth:750,margin:"0 auto",padding:"24px 16px"}}>
        <div style={{background:"linear-gradient(135deg,rgba(124,92,252,0.1),rgba(192,132,252,0.05))",border:"1px solid rgba(124,92,252,0.25)",borderRadius:16,padding:"16px 20px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{fontSize:11,color:"#7c5cfc",fontWeight:700,marginBottom:4}}>YOUR PAGE URL</div>
            <div style={{fontSize:14,color:"#c084fc"}}>{myUrl}</div>
          </div>
          <button onClick={copyUrl} style={{background:"rgba(124,92,252,0.15)",border:"1px solid rgba(124,92,252,0.3)",borderRadius:8,padding:"8px 16px",color:"#c084fc",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif",fontWeight:600}}>
            {copied?"✅ Copied!":"📋 Copy Link"}
          </button>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:20}}>
          {[{label:"Total Links",value:userData.links.length,emoji:"🔗"},{label:"Total Views",value:userData.totalViews||0,emoji:"👁"},{label:"Total Clicks",value:userData.links.reduce((a,l)=>a+(l.clicks||0),0),emoji:"👆"},{label:"Active",value:userData.links.filter(l=>!l.hidden).length,emoji:"✅"}].map(s=>(
            <div key={s.label} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"14px 12px",textAlign:"center"}}>
              <div style={{fontSize:20,marginBottom:4}}>{s.emoji}</div>
              <div style={{fontSize:22,fontWeight:800,color:"#7c5cfc"}}>{s.value}</div>
              <div style={{fontSize:11,color:"#6b6b80"}}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{display:"flex",gap:4,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:4,marginBottom:20,overflowX:"auto"}}>
          {tabs.map(tab=>(
            <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{flex:1,minWidth:"fit-content",padding:"8px 10px",border:"none",cursor:"pointer",borderRadius:10,fontWeight:600,fontSize:12,color:activeTab===tab.id?"white":"#6b6b80",background:activeTab===tab.id?"linear-gradient(135deg,#7c5cfc,#c084fc)":"transparent",fontFamily:"Inter,sans-serif",whiteSpace:"nowrap"}}>
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab==="links" && (
          <div className="tab-content">
            <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:20,marginBottom:16}}>
              <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>➕ Add New Link</div>
              <div style={{display:"grid",gridTemplateColumns:"56px 1fr",gap:10,marginBottom:10}}>
                <input style={{...inp,textAlign:"center",fontSize:22,padding:"10px 6px"}} value={newLink.emoji} onChange={e=>setNewLink({...newLink,emoji:e.target.value})} placeholder="🔗"/>
                <input style={inp} placeholder="Link Title" value={newLink.title} onChange={e=>setNewLink({...newLink,title:e.target.value})}/>
              </div>
              <input style={{...inp,marginBottom:10}} placeholder="URL (e.g. instagram.com/username)" value={newLink.url} onChange={e=>setNewLink({...newLink,url:e.target.value})}/>
              <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
                {["🔗","📸","▶️","🎵","💼","🌐","💬","🐙","📧","🎮","🛍️","🎨","📝","🎤","📱"].map(e=>(
                  <button key={e} onClick={()=>setNewLink({...newLink,emoji:e})} style={{background:newLink.emoji===e?"rgba(124,92,252,0.3)":"rgba(255,255,255,0.05)",border:`1px solid ${newLink.emoji===e?"rgba(124,92,252,0.5)":"rgba(255,255,255,0.1)"}`,borderRadius:8,padding:"6px 10px",cursor:"pointer",fontSize:18}}>{e}</button>
                ))}
              </div>
              <button onClick={addLink} style={{width:"100%",padding:"12px",background:"linear-gradient(135deg,#7c5cfc,#c084fc)",border:"none",borderRadius:12,color:"white",fontWeight:700,cursor:"pointer",fontSize:14,fontFamily:"Inter,sans-serif"}}>
                ➕ Add Link
              </button>
            </div>
            {userData.links.length===0 ? (
              <div style={{textAlign:"center",padding:"48px 20px",color:"#4a4a5a",border:"1px dashed rgba(255,255,255,0.08)",borderRadius:16}}>
                <div style={{fontSize:48,marginBottom:12}}>🔗</div>
                <div style={{fontSize:16}}>No links yet! Add your first link above</div>
              </div>
            ) : userData.links.map((link,i)=>(
              <div key={link.id} className="link-card" draggable onDragStart={()=>setDragIndex(i)} onDragOver={e=>{e.preventDefault();if(dragIndex!==null&&dragIndex!==i){moveLink(dragIndex,i);setDragIndex(i);}}} onDragEnd={()=>setDragIndex(null)}
                style={{background:link.hidden?"rgba(255,255,255,0.02)":"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"14px 16px",marginBottom:10,display:"flex",alignItems:"center",gap:12,opacity:link.hidden?0.5:1,cursor:"grab",transition:"all 0.2s"}}>
                <span style={{color:"#4a4a5a",fontSize:16}}>⠿</span>
                <span style={{fontSize:22}}>{link.emoji}</span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:600,fontSize:14,marginBottom:2}}>{link.title}</div>
                  <div style={{fontSize:11,color:"#6b6b80",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{link.url}</div>
                  <div style={{fontSize:11,color:"#7c5cfc",marginTop:2}}>👆 {link.clicks||0} clicks</div>
                </div>
                <div style={{display:"flex",gap:6}}>
                  <button onClick={()=>toggleLink(link.id)} style={{background:`rgba(${link.hidden?"34,197,94":"239,68,68"},0.1)`,border:`1px solid rgba(${link.hidden?"34,197,94":"239,68,68"},0.2)`,borderRadius:8,padding:"5px 10px",color:link.hidden?"#86efac":"#f87171",cursor:"pointer",fontSize:12,fontFamily:"Inter,sans-serif"}}>
                    {link.hidden?"Show":"Hide"}
                  </button>
                  <button onClick={()=>deleteLink(link.id)} style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",borderRadius:8,padding:"5px 10px",color:"#f87171",cursor:"pointer",fontSize:12,fontFamily:"Inter,sans-serif"}}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab==="profile" && (
          <div className="tab-content" style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:24}}>
            <div style={{fontWeight:700,fontSize:16,marginBottom:20}}>👤 Edit Profile</div>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div><label style={{fontSize:12,color:"#6b6b80",marginBottom:6,display:"block",fontWeight:600}}>Display Name</label><input style={inp} value={userData.name} onChange={e=>setUserData({...userData,name:e.target.value})}/></div>
              <div><label style={{fontSize:12,color:"#6b6b80",marginBottom:6,display:"block",fontWeight:600}}>Bio</label><textarea style={{...inp,height:90,resize:"vertical"}} value={userData.bio||""} onChange={e=>setUserData({...userData,bio:e.target.value})} placeholder="Tell people about yourself..."/></div>
              <div><label style={{fontSize:12,color:"#6b6b80",marginBottom:6,display:"block",fontWeight:600}}>Location</label><input style={inp} value={userData.location||""} onChange={e=>setUserData({...userData,location:e.target.value})} placeholder="e.g. Lahore, Pakistan"/></div>
              <button onClick={()=>{saveUser(userData);notify("✅ Profile saved!");}} style={{padding:"12px",background:"linear-gradient(135deg,#7c5cfc,#c084fc)",border:"none",borderRadius:12,color:"white",fontWeight:700,cursor:"pointer",fontSize:14,fontFamily:"Inter,sans-serif"}}>Save Profile ✅</button>
            </div>
          </div>
        )}

        {activeTab==="socials" && (
          <div className="tab-content" style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:24}}>
            <div style={{fontWeight:700,fontSize:16,marginBottom:6}}>📱 Social Media Links</div>
            <p style={{fontSize:13,color:"#6b6b80",marginBottom:20}}>These show as badges on your page</p>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {Object.entries(SOCIAL_ICONS).map(([key,social])=>(
                <div key={key} style={{display:"flex",alignItems:"center",gap:12}}>
                  <span style={{fontSize:22,width:32}}>{social.emoji}</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,color:"#6b6b80",marginBottom:4,fontWeight:600}}>{social.label}</div>
                    <input style={inp} value={(userData.socials||{})[key]||""} onChange={e=>setUserData({...userData,socials:{...(userData.socials||{}),[key]:e.target.value}})} placeholder={social.placeholder}/>
                  </div>
                </div>
              ))}
              <button onClick={()=>{saveUser(userData);notify("✅ Saved!");}} style={{padding:"12px",background:"linear-gradient(135deg,#7c5cfc,#c084fc)",border:"none",borderRadius:12,color:"white",fontWeight:700,cursor:"pointer",fontSize:14,fontFamily:"Inter,sans-serif",marginTop:8}}>Save Social Links ✅</button>
            </div>
          </div>
        )}

        {activeTab==="themes" && (
          <div className="tab-content" style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:24}}>
            <div style={{fontWeight:700,fontSize:16,marginBottom:20}}>🎨 Choose Theme</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12}}>
              {Object.entries(THEMES).map(([id,theme])=>(
                <div key={id} onClick={()=>{saveUser({...userData,theme:id});notify(`🎨 ${theme.name} theme set!`);}}
                  style={{background:theme.bg,border:`2px solid ${userData.theme===id?theme.accent:"rgba(255,255,255,0.1)"}`,borderRadius:14,padding:"16px 12px",textAlign:"center",cursor:"pointer",transition:"all 0.2s"}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${theme.accent},${theme.accent2})`,margin:"0 auto 10px"}}/>
                  <div style={{fontSize:13,fontWeight:700,color:theme.text}}>{theme.name}</div>
                  {userData.theme===id && <div style={{fontSize:11,color:theme.accent,marginTop:4}}>✅ Active</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab==="analytics" && (
          <div className="tab-content" style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:24}}>
            <div style={{fontWeight:700,fontSize:16,marginBottom:20}}>📊 Link Performance</div>
            {userData.links.length===0 ? (
              <div style={{textAlign:"center",padding:"32px 0",color:"#4a4a5a"}}><div style={{fontSize:40,marginBottom:12}}>📊</div><div>Add links to see analytics</div></div>
            ) : userData.links.map(link=>{
              const maxClicks = Math.max(...userData.links.map(l=>l.clicks||0),1);
              const pct = ((link.clicks||0)/maxClicks)*100;
              return (
                <div key={link.id} style={{marginBottom:16}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}><span>{link.emoji}</span><span style={{fontSize:14,fontWeight:600}}>{link.title}</span></div>
                    <span style={{fontSize:14,fontWeight:700,color:"#7c5cfc"}}>{link.clicks||0} clicks</span>
                  </div>
                  <div style={{background:"rgba(255,255,255,0.06)",borderRadius:999,height:8,overflow:"hidden"}}>
                    <div style={{background:"linear-gradient(90deg,#7c5cfc,#c084fc)",height:"100%",width:`${pct}%`,borderRadius:999,transition:"width 0.8s ease"}}/>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab==="settings" && (
          <div className="tab-content" style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:16,padding:24}}>
              <div style={{fontWeight:700,fontSize:16,marginBottom:16}}>⚙️ Page Settings</div>
              {[
                {key:"showViews",label:"Show View Count",desc:"Display total views on your page"},
                {key:"animated",label:"Animated Background",desc:"Add subtle animation to your page"},
                {key:"showBranding",label:"Show MyLinks Branding",desc:'Show "Made with MyLinks" footer'},
              ].map(({key,label,desc})=>(
                <div key={key} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
                  <div><div style={{fontWeight:600,fontSize:14}}>{label}</div><div style={{fontSize:12,color:"#6b6b80"}}>{desc}</div></div>
                  <button onClick={()=>saveUser({...userData,[key]:!userData[key]})} style={{background:userData[key]?"rgba(124,92,252,0.2)":"rgba(255,255,255,0.06)",border:`1px solid ${userData[key]?"rgba(124,92,252,0.4)":"rgba(255,255,255,0.1)"}`,borderRadius:999,padding:"6px 16px",color:userData[key]?"#c084fc":"#6b6b80",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif",fontWeight:600}}>
                    {userData[key]?"ON":"OFF"}
                  </button>
                </div>
              ))}
            </div>
            <div style={{background:"rgba(239,68,68,0.05)",border:"1px solid rgba(239,68,68,0.15)",borderRadius:16,padding:24}}>
              <div style={{fontWeight:700,fontSize:16,marginBottom:8,color:"#f87171"}}>⚠️ Danger Zone</div>
              <button onClick={()=>{if(window.confirm("Delete all links?")){saveUser({...userData,links:[]});notify("🗑️ All links deleted");}}} style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.25)",borderRadius:10,padding:"10px 20px",color:"#f87171",cursor:"pointer",fontSize:13,fontFamily:"Inter,sans-serif",fontWeight:600}}>
                🗑️ Delete All Links
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ViewPage({ username }) {
  const [profile, setProfile] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("ml_users")||"[]");
    const user = users.find(u=>u.username===username);
    if (user) {
      const updated = {...user, totalViews:(user.totalViews||0)+1};
      localStorage.setItem("ml_users", JSON.stringify(users.map(u=>u.id===updated.id?updated:u)));
      setProfile(updated);
    } else setNotFound(true);
  }, [username]);

  if (notFound) return (
    <div style={{minHeight:"100vh",background:"#0a0a0f",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Inter,sans-serif",color:"#f0f0f5",flexDirection:"column",gap:16,textAlign:"center",padding:20}}>
      <div style={{fontSize:64}}>😕</div>
      <h2 style={{fontSize:24,fontWeight:700}}>Page not found</h2>
      <p style={{color:"#6b6b80"}}>@{username} doesn&apos;t exist</p>
      <a href="/" style={{background:"linear-gradient(135deg,#7c5cfc,#c084fc)",color:"white",textDecoration:"none",padding:"12px 28px",borderRadius:12,fontWeight:600,fontSize:14}}>Create your own page →</a>
    </div>
  );

  if (!profile) return <div style={{minHeight:"100vh",background:"#0a0a0f",display:"flex",alignItems:"center",justifyContent:"center",color:"#f0f0f5",fontFamily:"Inter,sans-serif"}}>Loading...</div>;

  const t = THEMES[profile.theme||"dark"];

  function handleClick(link) {
    const users = JSON.parse(localStorage.getItem("ml_users")||"[]");
    localStorage.setItem("ml_users", JSON.stringify(users.map(u=>u.id===profile.id?{...u,links:u.links.map(l=>l.id===link.id?{...l,clicks:(l.clicks||0)+1}:l)}:u)));
    window.open(link.url,"_blank");
  }

  return (
    <div style={{minHeight:"100vh",background:t.bg,fontFamily:"Inter,sans-serif",color:t.text,position:"relative",overflow:"hidden"}}>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        .link-btn{transition:all 0.2s!important}
        .link-btn:hover{transform:translateY(-2px)!important;opacity:0.92!important}
      `}</style>
      <div style={{maxWidth:520,margin:"0 auto",padding:"48px 20px 80px",position:"relative",zIndex:1}}>
        <div style={{textAlign:"center",marginBottom:32,animation:"fadeUp 0.5s ease both"}}>
          <div style={{width:88,height:88,borderRadius:"50%",background:`linear-gradient(135deg,${t.accent},${t.accent2})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,margin:"0 auto 16px",boxShadow:`0 10px 40px ${t.accent}55`}}>
            {profile.avatar||profile.name[0].toUpperCase()}
          </div>
          <h1 style={{fontSize:24,fontWeight:800,marginBottom:4}}>{profile.name}</h1>
          <p style={{color:t.sub,fontSize:14,marginBottom:profile.bio?8:0}}>@{profile.username}</p>
          {profile.bio && <p style={{color:t.sub,fontSize:14,lineHeight:1.7,maxWidth:380,margin:"0 auto"}}>{profile.bio}</p>}
          {profile.location && <p style={{color:t.sub,fontSize:13,marginTop:6}}>📍 {profile.location}</p>}
          {profile.showViews && <p style={{color:t.sub,fontSize:12,marginTop:8}}>👁 {profile.totalViews||0} views</p>}
        </div>
        {profile.socials && Object.keys(profile.socials).filter(k=>profile.socials[k]).length>0 && (
          <div style={{display:"flex",justifyContent:"center",gap:10,marginBottom:24,flexWrap:"wrap"}}>
            {Object.entries(profile.socials).filter(([,v])=>v).map(([key,url])=>(
              <a key={key} href={url.startsWith("http")?url:"https://"+url} target="_blank" rel="noreferrer"
                style={{background:t.card,border:`1px solid ${t.border}`,borderRadius:999,padding:"8px 14px",color:t.text,textDecoration:"none",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
                {SOCIAL_ICONS[key]?.emoji} {SOCIAL_ICONS[key]?.label}
              </a>
            ))}
          </div>
        )}
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {profile.links.filter(l=>!l.hidden).map((link,i)=>(
            <button key={link.id} className="link-btn" onClick={()=>handleClick(link)}
              style={{width:"100%",background:t.card,border:`1px solid ${t.border}`,borderRadius:16,padding:"16px 20px",color:t.text,cursor:"pointer",fontSize:15,fontWeight:600,fontFamily:"Inter,sans-serif",display:"flex",alignItems:"center",gap:14,animation:`fadeUp 0.4s ease ${i*0.06}s both`}}>
              <span style={{fontSize:24}}>{link.emoji}</span>
              <span style={{flex:1,textAlign:"left"}}>{link.title}</span>
              <span style={{color:t.accent,fontSize:16}}>→</span>
            </button>
          ))}
        </div>
        {profile.showBranding!==false && (
          <div style={{textAlign:"center",marginTop:40}}>
            <a href="/" style={{color:t.sub,textDecoration:"none",fontSize:13,opacity:0.7}}>
              🔗 Made with <strong style={{color:t.accent}}>MyLinks</strong>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}