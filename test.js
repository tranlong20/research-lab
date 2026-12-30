// Kiểm thử: node test.js  (cần: npm i --no-save playwright)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),err=[];
p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
await p.goto('file://'+__dirname+'/index.html');
for(const h of ['tu-dien','tu-dien/htmt','hoc-vien','tap-chi','du-lieu','lab','ai','phuong-phap','thi-nghiem','mo-phong']){
 await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(150);
 const w=await p.evaluate(()=>document.documentElement.scrollWidth);if(w>390)err.push(h+' tràn ngang '+w);}
const r=await p.evaluate(()=>({prop:sizes.prop(.5,.05,.05,0),t:sizes.ttest(.5,.05,.8),c:sizes.corr(.3,.05,.8),k:+kappa(40,5,7,148).toFixed(3),a:alpha([[1,2,3,4],[1,2,3,4]]),
 bad:allTerms().filter(t=>t.length!==10||!t[5]||!t[9]||!G[t[4]]).map(t=>t[0]),noDetail:T.filter(t=>!DETAIL[t[0]]).map(t=>t[0]),dup:T.length-new Set(T.map(t=>t[0])).size,n:T.length,
 links:[...METHODS.map(m=>m[5]),...COURSES.flatMap(c=>c[2].flatMap(l=>l[2].split(' ')))].filter(x=>!T.some(t=>t[0]===x)),
 j:readJournals('Rank;Title;Issn;SJR Best Quartile\n1;"A; B Journal";"12345678";Q1')[0],
 dag:dag('C->X\nC->Y\nX->M\nM->Y\nX->K\nY->K','X','Y').roles}));
console.log(JSON.stringify(r),err);
await p.evaluate(()=>location.hash='tu-dien');await p.screenshot({path:'/tmp/s1.png'});
await p.evaluate(()=>location.hash='tu-dien/htmt');await p.waitForTimeout(100);await p.screenshot({path:'/tmp/s2.png'});
await b.close();process.exit(err.length?1:0)})();
