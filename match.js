import {stemmer} from 'stemmer'
import data from './faq.json' with {type:'json'}
export const batch='Check your official batch email or WhatsApp group for your deadline, submission link and schedule. These vary by batch.'
const tokens=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>!('a an the for do i my me can what is how to where are of on in should must get please you tell'.split(' ').includes(w))).map(w=>stemmer(w))
const rows=data.flatMap(([q,a])=>q.split('|').map(x=>({a,t:tokens(x)})))
const df=new Map()
for(const {t} of rows)for(const w of new Set(t))df.set(w,(df.get(w)||0)+1)
function vector(t){
 const v=new Map()
 for(const w of t)v.set(w,(v.get(w)||0)+1+Math.log((rows.length+1)/((df.get(w)||0)+1)))
 const length=Math.hypot(...v.values())
 for(const [w,n] of v)v.set(w,n/length)
 return v
}
for(const row of rows)row.v=vector(row.t)
export function match(q){
 if(/dead\s?line|due date|last date|when .*submit|submission (link|portal|date)|form link|batch dates|extension|schedule|submit.*link/i.test(q))return batch
 const v=vector(tokens(q))
 let best=.56,answer=''
 for(const row of rows){
 let score=0
 for(const [w,n] of row.v)score+=n*(v.get(w)||0)
 if(score>best){best=score;answer=row.a}
 }
 return answer
}
