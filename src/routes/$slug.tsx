import {createFileRoute,notFound} from '@tanstack/react-router';
import ReactMarkdown from 'react-markdown';
import articles from '@/lib/article-catalog.json';
import {getContent} from '@/lib/content.functions';
import {pageHead} from '@/lib/travel';
export const Route=createFileRoute('/$slug')({loader:async({params})=>{if(!articles.some(x=>x.slug===params.slug))throw notFound();const content=await getContent({data:{slug:params.slug}});if(!content)throw notFound();return content;},head:({loaderData:d})=>pageHead(d?.title??'Travel journal','Tanzania travel advice from Relax Africa.',undefined,d?`/${d.slug}`:undefined),errorComponent:()=> <main className="form-page wrap"><h1>This article could not load</h1><p>Please try refreshing.</p></main>,notFoundComponent:()=> <main className="form-page wrap"><h1>Page not found</h1></main>,component:Article});
function Article(){const content=Route.useLoaderData();return <main className="form-page wrap"><div className="form-heading"><p className="eyebrow">TRAVEL JOURNAL</p><h1>{content.title}</h1></div><article className="prose"><ReactMarkdown>{content.markdown}</ReactMarkdown></article></main>}
