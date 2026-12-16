import tours from './tour-catalog.json';
import articles from './article-catalog.json';
export function cleanContent(markdown:string){
 let text=markdown.replace(/^# .+\n/gm,'').replace(/^#### Duration\s*\n[^\n]+\s*/m,'');
 // Malformed copies from the original site contain unrelated provider material.
 const unrelated=text.search(/(?:Summerwinter Africa Adventures|^#+.*Danish)/m);
 if(unrelated>=0)text=text.slice(0,unrelated);
 const known=new Set([...tours,...articles].map(t=>t.slug));
 text=text.replace(/\[([^\]]+)\]\(https:\/\/relaxafricasafari\.com([^)]*)\)/g,(_match,label:string,path:string)=>{
 const clean=path.replace(/\/$/,'');const slug=clean.split('/').at(-1)??'';
 if(known.has(slug)||/^\/categories\/(tanzania-safaris|trekking|zanzibar|cultural-tours|day-trips)$/.test(clean)||['/about','/contact','/plan'].includes(clean))return `[${label}](${clean})`;
 return label;
 });
 return text.trim();
}
export function journeySections(markdown:string){
 const clean=cleanContent(markdown).replace(/^\*\*(Day\s+\d[^\n]*?)\*\*\s*$/gmi,'### $1');
 const days:[string,string][]=[];
 const pattern=/^#{2,4}\s+(Day\s+\d[^\n]*)\n([\s\S]*?)(?=^#{2,4}\s+|$(?![\s\S]))/gmi;
 let remaining=clean;
 for(const match of clean.matchAll(pattern)){days.push([match[1]??'',match[2]??'']);remaining=remaining.replace(match[0],'');}
 const sections=remaining.split(/^##\s+/m).map(part=>{const newline=part.indexOf('\n');return {title:newline<0?part:part.slice(0,newline),body:newline<0?'':part.slice(newline+1).trim()};}).filter(s=>s.body);
 return {days,sections};
}
export type Tour=(typeof tours)[number];
export function curatedTours(){return tours.filter(t=>t.available&&!t.duplicateOf);}
export function matchesTour(t:Tour,filters:{duration?:string|undefined;destination?:string|undefined;collection?:string|undefined;season?:string|undefined;q?:string|undefined}){
 const days=parseInt(t.duration,10);
 return (!filters.duration||(filters.duration==='short'?days<=3:filters.duration==='week'?days>=4&&days<=7:days>=8))&&(!filters.destination||t.destinations.includes(filters.destination))&&(!filters.collection||t.collections.includes(filters.collection))&&(!filters.season||t.season===filters.season)&&(!filters.q||`${t.title} ${t.description}`.toLowerCase().includes(filters.q.toLowerCase()));
}
