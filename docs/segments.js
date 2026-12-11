/* Department segment names; ordinal ranks and source values remain stable. */
(()=>{
 const version='department-segments-v1',labels=['A00','A0','A','B','C','D','HVAN'],source=['A','B','C','D','E','F','HVAN'],views=new WeakMap();
 const rename=value=>labels[source.indexOf(value)]??value;
 const rule='原A→A00；原B→A0；原C→A；原D→B；原E→C；原F→D；HVAN及其他分类不变。仅调整级别名称，不重划车型、不改变销量和价格。';
 function payload(p){if(p.data.meta.segmentNaming===version)return p;if(views.has(p))return views.get(p);const records=p.data.records.map(r=>{const original=r.segmentOriginal??r.segment;return {...r,segmentOriginal:original,segment:rename(original)}}),result={...p,data:{...p.data,records,meta:{...p.data.meta,segmentNaming:version,segmentNamingRule:rule}}};views.set(p,result);return result}
 function scheme(s){if(!s||s.segmentNaming===version)return s;const result=structuredClone(s),values=result.settings?.['f-segment'];if(Array.isArray(values))result.settings['f-segment']=values.map(rename);result.segmentNaming=version;return result}
 globalThis.MarketSegments={version,labels,rule,rename,payload,scheme,sorted:values=>values.sort((a,b)=>{const rank=v=>labels.includes(v)?labels.indexOf(v):labels.length;return rank(a)-rank(b)||a.localeCompare(b)})};
 document.addEventListener('DOMContentLoaded',()=>{document.getElementById('f-segment').parentElement.firstChild.textContent='区隔（A00 / A0 / A / B / C / D 等）'});
})();
