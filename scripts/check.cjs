const fs=require("fs"),assert=require('node:assert/strict'),path=require('path'),ts=require(process.cwd()+'/node_modules/typescript');
const modules={};
function load(name) {
 if(modules[name])return modules[name]
 const src=fs.readFileSync(name.replace('@/','')+'.ts','utf8');
 const js=ts.transpileModule(src,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
 const ex={}; modules[name]=ex;new Function('exports','require',js)(ex,load);return ex
}
const {catalogue,fields,entry,workCount,opening}=load('@/lib/work-index'),{folders}=load('@/lib/photo-registry'),{prototypes}=load('@/lib/prototypes');
let count=0, blanks=[], art=[], keys=[], plain=[], demos=0;
const all=catalogue('全部','');
const ids=all.matched.flatMap(m=>m.modules.flatMap(p=>p.ids))
assert.equal(new Set(ids).size,ids.length);assert.equal(ids.length,workCount);assert.deepEqual(ids.slice().sort(),folders.map(x=>x.id).sort())
for (const id of ["zhishi","little-escape"]) assert.equal(entry(id).category,"独立项目");
assert(!ids.includes("preface") && !prototypes.preface);
for (const file of ["public/demos/preface.json","public/plates/preface.svg"]) assert(!fs.existsSync(file));
for (const f of fields){
 const list=catalogue(f.name,'').matched[0];const ids=list.modules.flatMap(m=>m.ids)
 for (const id of ids) assert.equal(entry(id).category,f.name)
 assert(f.focus.every(id=>ids.includes(id)))
 console.log(f.name,ids.length,'featured',f.focus.length);
}
assert.deepEqual(opening.map(id=>entry(id).category),fields.map(f=>f.name))
for (const t of ['数据','礼物','界面','哥本哈根','原型','上海','设计','Beaver','生日','建筑与空间'])assert(catalogue("全部",t).total||t==='生日')
for(const f of folders) {
 assert(f.slots.length&&f.slots[0].id==='cover');
 if(!f.slots.some(s=>s.art)&&!prototypes[f.id])blanks.push(f.id);
 for(const p of f.slots) {
  assert(!keys.includes(f.id+'/'+p.id));keys.push(f.id+'/'+p.id)
  if(p.art){
    art.push(p.art);for(const size of ['small','full'])assert(fs.existsSync('public/plates/'+size+'/'+p.art+'.webp'),p.art)
  }
 }
}
for(const id in prototypes){
 assert(ids.includes(id));
 for(const demo of prototypes[id]){
  const b=JSON.parse(fs.readFileSync('public/demos/'+demo.file+'.json'))
  assert(/<head\b[^>]*>/i.test(b))
  if(!/<script\b/i.test(b))plain.push(demo.file)
  demos++;
 }
}
console.log({workCount,slots:keys.length,art:art.length,projectsWithHTML:Object.keys(prototypes).length,demos,missing:blanks.length,plain})
console.log(blanks.join(', '))

const {robots,platforms,focusIds,comparisonIds}=load('@/lib/beaver/competitor-data');
const bs=new Set([...robots,...platforms].map(x=>x.id));
assert.equal(bs.size,robots.length+platforms.length);
assert([...focusIds,...comparisonIds].every(id=>bs.has(id)));
assert.equal(entry("beaver").story.link[1],"/beaver");
console.log("Beaver",robots.length,"products",platforms.length,"platforms",comparisonIds.length,"compared")
