import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {PanelLeft,SquarePen,Sun,Moon,Trash2,ArrowUp,CodeXml,GraduationCap,Send,FileText,MessagesSquare,Sparkles,Search} from 'lucide-react'
import '@fontsource-variable/inter'
import './style.css'
import {match} from './match'
function Bot(){return <div className="bot" aria-hidden><div className="head"><i/><i/></div><div className="body"/><div className="shadow"/></div>}
const prompts=[[Send,'Submit tasks','How do I submit my tasks?'],[CodeXml,'GitHub setup','How do I upload code to GitHub?'],[GraduationCap,'Certificates','How do I get my certificate?'],[FileText,'LinkedIn post','What should my LinkedIn post include?']]
function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function App(){
 const [chats,set]=useState(()=>read('askoraChats',[])),[id,select]=useState(null),[dark,theme]=useState(()=>read('askoraDark',true)),[open,toggle]=useState(innerWidth>760),[value,type]=useState(''),[filter,search]=useState(''),[warning,warn]=useState(false)
 const chat=chats.find(c=>c.id===id),box=useRef(),end=useRef(),busy=useRef(false),[pending,wait]=useState(false)
 useEffect(()=>{try{localStorage.setItem('askoraChats',JSON.stringify(chats));localStorage.setItem('askoraDark',JSON.stringify(dark))}catch{warn(true)}},[chats,dark])
 useEffect(()=>{end.current?.scrollIntoView({block:'end'})},[chat])
 function go(key){select(key);type('');search('');if(innerWidth<=760)toggle(false);box.current?.focus()}
 function send(q){
 q=q.trim();if(!q||pending)return
 const c={id:chat?.id??crypto.randomUUID(),messages:[...(chat?.messages||[]),{q,a:match(q)}]}
 set([c,...chats.filter(x=>x.id!==c.id)]);select(c.id);type('');box.current.focus()
 }
 async function ask(m){
 if(busy.current)return
 busy.current=true;wait(true)
 let a
 try{const r=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:m.q}),signal:AbortSignal.timeout(25000)})
 if(r.ok)a=(await r.json()).answer}catch{}
 set(old=>old.map(c=>c.id!==id?c:{...c,messages:c.messages.map(x=>x!==m?x:{...x,a:a||'',failed:!a,ai:!!a})}))
 busy.current=false;wait(false)
 }
 return <div className={dark?'app dark':'app'}>
 {open&&<><div className="overlay" onClick={()=>toggle(false)}/><aside>
 <div className="row"><strong><span className="logo">✳</span> Askora</strong><button title="Close sidebar" onClick={()=>toggle(false)}><PanelLeft/></button></div>
 <button onClick={()=>go(null)}><SquarePen/>New chat</button>
 <label><Search/><input aria-label="Search chats" placeholder="Search chats" value={filter} onChange={e=>search(e.target.value)}/></label>
 <small>Recent chats</small><section>{chats.filter(c=>c.messages.some(m=>m.q.toLowerCase().includes(filter.toLowerCase()))).map(c=><div key={c.id} className={'row '+(id===c.id?'active':'')}><button onClick={()=>go(c.id)}><span>{c.messages[0].q}</span></button><button title="Delete chat" onClick={()=>{set(chats.filter(x=>x!==c));if(c.id===id)go(null)}}><Trash2/></button></div>)}
 {!chats.length&&<p>Chats you start will appear here.</p>}</section>
 {!!chats.length&&<button onClick={()=>{if(confirm('Delete all chats from this browser?')){set([]);go(null)}}}><Trash2/>Clear history</button>}
 <button onClick={()=>theme(!dark)}>{dark?<Sun/>:<Moon/>}{dark?'Light':'Dark'} mode</button>
 <p>History stays in this browser.</p></aside></>}
 <main><header className="row"><div className="row">{!open&&<button title="Open sidebar" onClick={()=>toggle(true)}><PanelLeft/></button>}Askora AI</div><button title="New chat" onClick={()=>go(null)}><SquarePen/></button></header>
 {chat&&<article><div className="wrap">{chat.messages.map((m,i)=><div key={i}><div className="user">{m.q}</div><b><span className="logo">✳</span> {m.ai?'Askora · AI generated':'Askora'}</b><div className="answer">{m.a||<>{m.failed?'AI is unavailable right now. Saved FAQs still work.':'I couldn’t find a close FAQ match. Try rephrasing or ask AI for technical help.'}<p>Only this question goes to Cloudflare when you click. Remove private details first.</p><button className="pill" disabled={pending} onClick={()=>ask(m)}><Sparkles/>{pending?'Working…':'Ask AI'}</button></>}</div></div>)}<div ref={end}/></div></article>}
 <div className={'wrap '+(!chat?'hero':'')}>
 {!chat&&<><Bot/><h1>How can I help?</h1><div className="sub">Your CodeAlpha internship assistant</div></>}
 <form onSubmit={e=>{e.preventDefault();send(value)}}><textarea rows="2" ref={box} maxLength={1500} placeholder="Ask about your internship or code…" aria-label="Message" value={value} onChange={e=>type(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send(value)}}}/><div className="row"><div className="mode"><MessagesSquare/> FAQ first</div><button title="Send" disabled={!value.trim()||pending}><ArrowUp/></button></div></form>
 {!chat&&<div className="choices">{prompts.map(([Icon,label,q])=><button className="pill" key={label} onClick={()=>send(q)}><Icon/>{label}</button>)}</div>}
 </div><footer>{warning?'Browser storage unavailable. History may not persist.':'Independent student project · Verify official details with CodeAlpha.'}</footer></main></div>
}
createRoot(document.getElementById('root')).render(<App/>)

