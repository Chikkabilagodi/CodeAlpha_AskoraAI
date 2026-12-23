export default {
 async fetch(request,env){
 const reply=(answer,status=200)=>Response.json({answer},{status})
 const url=new URL(request.url)
 if(url.pathname!='/api/ask')return env.ASSETS.fetch(request)
 if(request.method!=='POST'||request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')!=='application/json')return reply('',403)
 if(Number(request.headers.get('Content-Length')||99999)>10000)return reply('',413)
 try{
 const {question}=await request.json()
 if(typeof question!=='string'||!question.trim()||question.length>1500)return reply('',400)
 if(!env.AI||!env.LIMIT)return reply('',503)
 if(!(await env.LIMIT.limit({key:request.headers.get('CF-Connecting-IP')||'local'})).success)return reply('',429)
 const result=await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast',{max_tokens:400,messages:[
 {role:'system',content:'You are Askora, an independent student assistant. Give concise plain text programming, GitHub and project help only. Refer any internship policy, link, fee, schedule or eligibility question to official CodeAlpha batch instructions. Never invent rules or request secrets. Decline unrelated requests.'},
 {role:'user',content:question}]})
 return reply(result.response)
 }catch{return reply('',503)}
 }
}
