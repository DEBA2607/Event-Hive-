import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../apiConfig";
import { homeFor, sessionRole } from "../session";
import "./Landing.css";

function PassIllustration() {
  return (
    <svg className="eh-art" viewBox="0 0 560 460" aria-hidden="true">
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#5834df"/><stop offset=".52" stopColor="#ab6afa"/>
          <stop offset=".83" stopColor="#ff8662"/><stop offset="1" stopColor="#ffbd72"/>
        </linearGradient>
        <path id="pass" d="M18 0H365Q383 0 383 18V261a18 18 0 0 0 0 36v60q0 18-18 18H18q-18 0-18-18v-60a18 18 0 0 0 0-36V18Q0 0 18 0Z"/>
        <clipPath id="ticketClip"><use href="#pass"/></clipPath>
        <path id="spark" d="M0-22Q2-2 20 0Q2 2 0 22Q-2 2-20 0Q-2-2 0-22"/>
      </defs>
      <g transform="translate(109 42) rotate(8 190 180)">
        <use href="#pass" fill="#231d33" transform="translate(7 8)"/>
        <use href="#pass" fill="#ffcd51" stroke="#231d33" strokeWidth="3"/>
      </g>
      <g transform="translate(66 39) rotate(-9 190 180)">
        <use href="#pass" fill="#fff9ed"/>
        <g clipPath="url(#ticketClip)">
          <path fill="url(#sunset)" d="M0 0H383V279H0Z"/>
          <circle cx="193" cy="196" r="96" fill="#ffdd73"/>
          <g fill="none" stroke="#fff5e1" opacity=".6">
            {[112,127,142,157].map(r => <circle key={r} cx="193" cy="196" r={r}/>)}
          </g>
          <g fill="#fff8dc">
            <use href="#spark" transform="translate(62 94) scale(.76)"/>
            <use href="#spark" transform="translate(325 68) scale(.5)"/>
            <use href="#spark" transform="translate(280 111) scale(.35)"/>
            <use href="#spark" transform="translate(131 55) scale(.38)"/>
          </g>
          <path fill="#9754cb" d="M0 162L77 195 131 182 230 212 318 173 383 155V280H0Z"/>
          <path fill="#562b92" d="M0 189L82 208 144 199 220 224 319 200 383 178V280H0Z"/>
          <g fill="#231d33" stroke="#231d33" strokeLinecap="round">
            {Array.from({length:22},(_,i)=>{
              const x=i*19-5, y=220+Math.round(12*Math.sin(i*12.7+1)+8*Math.sin(i*4));
              return <g key={i} transform={`translate(${x} ${y})`}>
                <circle r={8+i%4}/><path d="M-16 65L-14 22Q-13 9 0 8Q12 9 14 21L17 80H-17Z"/>
                {i%3===1 && <path d="M-6 22L-23 1L-28-29M9 21L21 0L33-22" strokeWidth="7" fill="none"/>}
              </g>;
            })}
            <path d="M132 275L126 237L109 198L104 165L96 149Q94 143 100 146L107 152L106 133Q108 128 111 133L116 149L122 138Q127 136 125 143L119 163L124 192L149 223L162 278Z"/>
            <path d="M240 279L248 228L268 191L276 157L271 144L273 132L280 135L285 121Q289 119 289 124L286 142L294 136Q298 135 296 140L287 158L282 194L270 240L271 279Z"/>
          </g>
          <rect y="279" width="383" height="96" fill="#fff9ed"/>
          <path d="M0 279H383" stroke="#231d33" strokeWidth="3" strokeDasharray="7 6"/>
          <text x="27" y="325" fill="#231d33" fontSize="28" fontWeight="900" letterSpacing="-1">EventHive</text>
          <text x="29" y="348" fill="#6240db" fontSize="12" fontWeight="bold" letterSpacing="3">ADMIT ONE</text>
          {Array.from({length:41},(_,i)=><rect key={i} x={201+i*3.75} y="301" width={[1,3,2,1,2][i%5]} height="48" fill="#231d33"/>)}
        </g>
        <use href="#pass" stroke="#231d33" strokeWidth="3" fill="none"/>
      </g>
      <g transform="translate(442 128) rotate(9)">
        <circle r="62" fill="#211b32" stroke="#fff9ed" strokeWidth="4"/>
        {[21,28,35,42,49,56].map(r=><circle key={r} r={r} stroke="#645775" fill="none"/>)}
        <circle r="20" fill="#ff8662"/><circle r="5" fill="#fff9ed"/>
      </g>
      <use href="#spark" fill="#6944ea" transform="translate(31 61) scale(1.1)"/>
      <use href="#spark" fill="#ff775b" transform="translate(508 326) scale(1.45)"/>
      <use href="#spark" fill="#241b37" transform="translate(530 291) scale(.62)"/>
    </svg>
  );
}

export default function Landing() {
  const role = sessionRole();
  const [events, setEvents] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    api.get("/api/Event", {signal: controller.signal}).then(({data}) => {
      if (Array.isArray(data)) setEvents(data.slice(0, 3));
    }).catch(() => setEvents([]));
    return () => controller.abort();
  }, []);
  const browse = role && role !== "attendee" ? homeFor(role) : "/eventattendee";
  return (
    <div className="eh-page">
      <header className="eh-wrap eh-header">
        <Link className="eh-brand" to="/"><i className="bi bi-ticket-perforated-fill" aria-hidden="true"/>EventHive</Link>
        <nav aria-label="Account">
          {role ? <Link className="eh-pill" to={homeFor(role)}>My dashboard</Link> : <>
            <Link to="/login">Log in</Link>
            <Link className="eh-pill" to="/signup">Sign up</Link>
          </>}
        </nav>
      </header>
      <main className="eh-wrap">
        <section className="eh-hero">
          <div>
            <h1>Good things<br/>happen <em>live.</em></h1>
            <p>Discover festivals, workshops and meetups, or bring people together at an event of your own.</p>
            <div className="eh-actions">
              <Link className="eh-pill eh-primary" to={browse}>{role && role !== "attendee" ? "Go to dashboard" : "Explore events"} <i className="bi bi-arrow-right"/></Link>
              {(!role || role === "organizer") && <Link className="eh-host" to="/eventForm/addevents"><i className="bi bi-plus-circle"/> Host an event</Link>}
            </div>
          </div>
          <PassIllustration/>
        </section>
        {events.length > 0 && <section className="eh-list">
          <h2>Explore events</h2>
          <div className="eh-cards">{events.map(event =>
            <article key={event.eventId}>
              {event.eventImage && <img src={event.eventImage} alt=""/>}
              <span>{event.category}</span><h3>{event.title}</h3>
              <p>{event.description}</p>
            </article>
          )}</div>
        </section>}
      </main>
      <footer className="eh-wrap eh-footer"><span>© {new Date().getFullYear()} EventHive</span><span>Discover · Connect · Experience</span></footer>
    </div>
  );
}
