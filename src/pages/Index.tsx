import { useState } from "react";
import { Bell, Check, ChevronDown, CircleHelp, Clapperboard, Clock3, Command, ExternalLink, FileText, Film, Gauge, LayoutDashboard, Menu, MoreHorizontal, Pause, Play, Plus, Search, Settings2, Sparkles, Video, WandSparkles, Youtube } from "lucide-react";

const agents = ["Research", "Hook", "Strategy", "Script", "Style", "Render", "Metadata"];
const initialVideos = [
  { title: "Why the ocean has a secret 'waterfall'", category: "Curious Earth", status: "Needs approval", progress: 100, color: "#d5e7e9", icon: "🌊", duration: "0:48", date: "Today, 10:30 AM", active: 6 },
  { title: "The tiny island that moves every year", category: "Curious Earth", status: "Rendering", progress: 72, color: "#f3dfbc", icon: "🏝️", duration: "0:56", date: "Today, 1:00 PM", active: 5 },
  { title: "A city where it rains fish", category: "Curious Earth", status: "Writing script", progress: 43, color: "#e1d8f2", icon: "🐟", duration: "0:—", date: "Tomorrow, 9:00 AM", active: 3 },
];

function App() {
  const [videos, setVideos] = useState(initialVideos);
  const [running, setRunning] = useState(true);
  const [activeTab, setActiveTab] = useState("All videos");
  const [notice, setNotice] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const startVideo = () => {
    const ideas = ["The world's quietest room is almost unbearable", "This forest makes its own rain", "The bridge that sings when the wind blows", "Why these clouds glow at night"];
    const title = ideas[videos.length % ideas.length];
    setVideos([{ title, category: "Curious Earth", status: "Researching", progress: 8, color: "#dce7ce", icon: "🌿", duration: "0:—", date: "Just now", active: 0 }, ...videos]);
    setNotice("A new video is in the pipeline");
    window.setTimeout(() => setNotice(""), 2600);
  };

  const approve = (title: string) => {
    setVideos(videos.map((video) => video.title === title ? { ...video, status: "Scheduled", date: "Today, 6:00 PM" } : video));
    setNotice("Approved — your video is queued for upload");
    window.setTimeout(() => setNotice(""), 2600);
  };

  const visibleVideos = videos.filter((video) => activeTab === "All videos" || (activeTab === "Needs approval" ? video.status === "Needs approval" : video.status === "Scheduled"));
  const countFor = (tab: string) => tab === "Needs approval" ? videos.filter(v => v.status === "Needs approval").length : tab === "Scheduled" ? videos.filter(v => v.status === "Scheduled").length : videos.length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Play size={17} fill="currentColor" /></div><span>clip<span className="brand-pilot">pilot</span></span></div>
        <div className="workspace"><div className="workspace-avatar">C</div><div><span className="eyebrow">YOUR WORKSPACE</span><strong>Curious Earth</strong></div><ChevronDown size={15} className="workspace-chevron" /></div>
        <div className="side-label">WORKSPACE</div>
        <nav className="nav-list">
          <button className="nav-item active"><LayoutDashboard size={17} />Overview</button>
          <button className="nav-item" onClick={() => setActiveTab("All videos")}><Clapperboard size={17} />Video pipeline<span className="nav-count">{videos.length}</span></button>
          <button className="nav-item" onClick={() => setNotice("Your content calendar is up to date")}><Clock3 size={17} />Schedule</button>
          <button className="nav-item" onClick={() => setNotice("Style library opened")}><WandSparkles size={17} />Style library</button>
          <button className="nav-item" onClick={() => setNotice("Performance insights are coming into focus")}><Gauge size={17} />Analytics</button>
        </nav>
        <div className="side-label agents-label">YOUR AGENTS <span className="agent-live-dot" /></div>
        <div className="agent-list">
          {[{n:"Researcher",c:"#7c70d8"},{n:"Hook writer",c:"#ea754a"},{n:"Strategist",c:"#419b83"},{n:"Scriptwriter",c:"#4893c2"},{n:"Video studio",c:"#d39a43"}].map((a,i)=><div className="agent-person" key={a.n}><span className="agent-avatar" style={{background:a.c}}>{["R","H","S","S","V"][i]}</span><span>{a.n}</span><span className="online-dot" /></div>)}
        </div>
        <div className="sidebar-bottom"><div className="usage-card"><div className="usage-top"><span>Monthly credits</span><span>68%</span></div><div className="usage-track"><span /></div><div className="usage-small">6,820 of 10,000 used</div><button onClick={() => setNotice("Plan options opened")}>Upgrade plan <ExternalLink size={12}/></button></div><button className="nav-item settings"><Settings2 size={17}/>Settings</button><div className="profile"><div className="profile-avatar">JD</div><div><strong>Jamie Dawson</strong><span>Creator plan</span></div><MoreHorizontal size={18}/></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="mobile-brand"><div className="brand-mark"><Play size={15} fill="currentColor" /></div>clippilot</div><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div><div className="top-actions"><button className="icon-button search-button" onClick={()=>setSearchOpen(!searchOpen)}><Search size={17}/></button><button className="icon-button notification-button" onClick={()=>setNotice("You’re all caught up")}><Bell size={17}/><i/></button><span className="top-divider"/><button className="help-button" onClick={()=>setNotice("Help center opened")}><CircleHelp size={16}/> Help</button><div className="profile-avatar top-profile">JD</div></div></header>
          {searchOpen && <div className="search-pop"><Search size={16}/><input autoFocus placeholder="Search videos, agents, settings…" onKeyDown={e=>e.key==="Escape"&&setSearchOpen(false)}/><kbd>ESC</kbd></div>}
        <div className="content">
          <section className="welcome-row"><div><div className="date-line"><span className="date-dot"/>MONDAY, JUNE 17, 2024</div><h1>Good morning, Jamie <span className="wave">✳</span></h1><p className="welcome-copy">Your next big video is already in motion.</p></div><button className="new-video-button" onClick={startVideo}><Plus size={17}/> Create a video</button></section>

          <section className="hero-card"><div className="hero-text"><div className="hero-chip"><Sparkles size={12}/> YOUR DAILY ENGINE</div><h2>Ideas in.<br/><span>Videos out.</span></h2><p>Your creative team is on autopilot.<br/>You’re still in the director’s seat.</p><div className="hero-actions"><button onClick={startVideo}><Plus size={15}/> Start a video</button><button className="hero-secondary" onClick={()=>setNotice("Pipeline activity opened")}><span className="play-outline"><Play size={10} fill="currentColor"/></span> See how it works</button></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-sun"/><div className="film-card film-back"><span>✦</span><div className="mini-lines"/></div><div className="film-card film-front"><div className="film-image"><span>🌋</span><i/></div><div className="film-info"><span className="tiny-tag">YOUR NEXT SHORT</span><b>Hidden worlds<br/>under our feet</b><div className="film-foot"><span><span className="tiny-dot"/> Ready to render</span><span>0:42</span></div></div></div><div className="floating-sticker sticker-spark">✦</div><div className="floating-sticker sticker-play"><Play size={12} fill="currentColor"/></div><div className="float-pill"><span className="float-check"><Check size={11}/></span> 7 agents, one great video</div></div><div className="hero-ornament">✳</div></section>

          <section className="stats-grid"><div className="stat-card"><div className="stat-icon stat-red"><Video size={17}/></div><span className="stat-label">VIDEOS IN PIPELINE</span><div className="stat-number">{videos.length}<span className="stat-delta">+3 this week</span></div><div className="stat-sub">Your next uploads, in progress</div><div className="spark-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><div className="stat-card"><div className="stat-icon stat-yellow"><Clock3 size={17}/></div><span className="stat-label">SCHEDULED THIS WEEK</span><div className="stat-number">12<span className="stat-delta delta-gold">↑ 4 from last week</span></div><div className="stat-sub">Across your channel calendar</div><div className="mini-calendar"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span><div><i/><i/><i/><i/><i/><i/><i/></div></div></div><div className="stat-card"><div className="stat-icon stat-green"><Youtube size={17}/></div><span className="stat-label">CHANNEL VIEWS</span><div className="stat-number">84.2k<span className="stat-delta">↑ 18.6%</span></div><div className="stat-sub">In the last 28 days</div><div className="view-chart"><svg viewBox="0 0 210 40" preserveAspectRatio="none"><path d="M0 34 C12 33 14 26 26 29 S42 24 52 28 S64 19 78 24 S91 18 102 22 S119 16 130 21 S149 12 159 17 S176 9 187 13 S198 7 210 2" fill="none" stroke="#42a78b" strokeWidth="2.5" strokeLinecap="round"/><path d="M0 40 L0 34 C12 33 14 26 26 29 S42 24 52 28 S64 19 78 24 S91 18 102 22 S119 16 130 21 S149 12 159 17 S176 9 187 13 S198 7 210 2 L210 40Z" fill="#e5f4ef"/></svg></div></div></section>

          <section className="pipeline-card"><div className="pipeline-heading"><div><div className="section-kicker">THE CONTENT ENGINE</div><h3>Today’s pipeline <span className="live-badge"><i/> LIVE</span></h3><p>Seven little steps between “what if?” and “it’s live.”</p></div><button className={`run-toggle ${running ? "is-running" : ""}`} onClick={()=>setRunning(!running)}>{running?<><span className="toggle-live"/>Automation on</>:<><Play size={11} fill="currentColor"/>Automation paused</>}</button></div><div className="pipeline-flow">{agents.map((agent,i)=><div className={`pipeline-step ${i<3?"step-done":i===3?"step-current":""}`} key={agent}><div className="step-circle">{i<3?<Check size={14}/>:i===3?<FileText size={14}/>:i===4?<WandSparkles size={14}/>:i===5?<Film size={14}/>:<Clapperboard size={14}/>}</div><span>{agent}</span>{i<agents.length-1&&<div className={`step-connector ${i<2?"connector-done":""}`}/>}</div>)}</div><div className="pipeline-foot"><span><Clock3 size={13}/> Next run in <b>5h 24m</b></span><span>Runs daily at <b>6:00 AM</b></span><button onClick={()=>setNotice("Automation schedule settings opened")}>Edit schedule <span>↗</span></button></div></section>

          <section className="videos-section"><div className="videos-heading"><div><div className="section-kicker">MADE FOR YOUR CHANNEL</div><h3>Video pipeline <span className="video-total">{videos.length}</span></h3></div><button className="view-all" onClick={()=>setActiveTab("All videos")}>View all videos <span>→</span></button></div><div className="video-tabs">{["All videos","Needs approval","Scheduled"].map(tab=><button className={activeTab===tab?"tab-active":""} key={tab} onClick={()=>setActiveTab(tab)}>{tab}<span>{countFor(tab)}</span></button>)}</div><div className="video-list">{visibleVideos.length===0?<div className="empty-state"><div className="empty-icon"><Clapperboard size={22}/></div><b>Nothing in this queue just yet</b><span>When a video lands here, you’ll see it ready to go.</span><button onClick={startVideo}><Plus size={14}/> Start a video</button></div>:visibleVideos.map((video,index)=><article className="video-row" key={video.title}><div className="video-thumb" style={{background:video.color}}><span>{video.icon}</span><div className="thumb-overlay"><Play size={12} fill="white"/></div><span className="video-duration">{video.duration}</span><span className="thumb-index">0{index+1}</span></div><div className="video-main"><div className="video-title-line"><h4>{video.title}</h4><span className={`status-pill ${video.status.toLowerCase().replace(/ /g,"-")}`}><i/>{video.status}</span></div><div className="video-meta"><span>{video.category}</span><i/>Updated {video.date}</div><div className="video-progress-line"><div className="progress-track"><span style={{width:`${video.progress}%`}}/></div><span>{video.progress}%</span></div></div><div className="video-agents"><div className="avatar-stack">{Array.from({length:video.active},(_,i)=><span key={i} style={{background:["#7c70d8","#ea754a","#419b83","#4893c2","#d39a43","#d26371","#527b9d"][i]}}>{["R","H","S","S","V","M","U"][i]}</span>)}</div><span>{video.active} / 7 agents</span></div><div className="video-action">{video.status==="Needs approval"?<button className="approve-button" onClick={()=>approve(video.title)}><Check size={13}/> Approve</button>:video.status==="Scheduled"?<span className="scheduled-label"><Check size={13}/> Queued</span>:<button className="more-button" onClick={()=>setNotice(`Working on: ${video.title}`)}><MoreHorizontal size={19}/></button>}<button className="more-button row-more" onClick={()=>setMenuOpen(!menuOpen)}><MoreHorizontal size={19}/></button></div></article>)}</div><div className="queue-footer"><span><span className="queue-indicator"/> All systems looking good</span><button onClick={startVideo}><Plus size={14}/> Add to pipeline</button></div></section>
          <footer className="page-footer"><span>Made for the videos you haven’t made yet. <span>✳</span></span><div><button onClick={()=>setNotice("Documentation opened")}>Documentation</button><button onClick={()=>setNotice("Feedback panel opened")}>Send feedback</button><span>ClipPilot © 2024</span></div></footer>
        </div>
      </main>
      {notice&&<div className="toast-message"><span><Check size={15}/></span>{notice}<button onClick={()=>setNotice("")}>×</button></div>}
      {menuOpen&&<div className="menu-dismiss" onClick={()=>setMenuOpen(false)}><div className="row-menu"><button onClick={()=>{setMenuOpen(false);setNotice("Video details opened")}}>View details</button><button onClick={()=>{setMenuOpen(false);setNotice("Video moved to drafts")}}>Move to drafts</button><button onClick={()=>{setMenuOpen(false);setNotice("Video options opened")}}>More options</button></div></div>}
    </div>
  );
}

export default App;
