import test from 'node:test'
import assert from 'node:assert/strict'
import {match,batch} from './match.js'
import faq from './faq.json' with {type:'json'}
for(const [q,a] of faq)test(q,()=>assert.equal(match(q.split('|')[0]),a))
test('batch routing',()=>assert.equal(match('What is my deadline?'),batch))
test('paraphrase',()=>assert.match(match('upload my code on Github'),/repository/))
test('unknown',()=>assert.equal(match('explain recursion in JavaScript'),''))
import worker from './worker.js'
const run=(env)=>worker.fetch(new Request('https://example.com/api/ask',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://example.com','Content-Length':'25'},body:JSON.stringify({question:'What is JS?'})}),env)
test('no AI',async()=>assert.equal((await run({})).status,503))
test('limit',async()=>assert.equal((await run({AI:{},LIMIT:{limit:()=>({success:false})}})).status,429))
test('mock AI',async()=>assert.equal((await (await run({AI:{run:()=>({response:'JavaScript'})},LIMIT:{limit:()=>({success:true})}})).json()).answer,'JavaScript'))
