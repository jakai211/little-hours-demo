const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createServer,allowed}=require('./server.cjs');
test('API boundaries and missing-key behavior',async()=>{const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;try{for(const [path,code] of [['health',200],['achievements?appid=bad',400],['achievements?appid=367520',503],['search?q=x',400],['unknown',404]]){const r=await fetch(base+'/api/steam/'+path);assert.equal(r.status,code);assert.match(r.headers.get('content-type'),/json/)}const r=await fetch(base+'/api/steam/search',{method:'POST'});assert.equal(r.status,405)}finally{await new Promise(r=>server.close(r))}});
test('rate limiter rejects excessive requests',()=>{for(let i=0;i<30;i++)assert.equal(allowed('test'),true);assert.equal(allowed('test'),false)});
