import {createServerFn} from '@tanstack/react-start';
import {getRequest} from '@tanstack/react-start/server';
import {z} from 'zod';
import tours from './tour-catalog.json';
import articles from './article-catalog.json';
import {cleanContent} from './journey-content';
export const getContent=createServerFn({method:'GET'}).inputValidator((d:unknown)=>z.object({slug:z.string().min(1).max(200)}).parse(d)).handler(async({data})=>{
 const item=tours.find(x=>x.slug===data.slug)??articles.find(x=>x.slug===data.slug);if(!item)return null;
 const request=getRequest();const url=new URL(item.contentUrl,request.url);
 const response=await fetch(url);if(!response.ok)throw new Error('Unable to load this itinerary. Please try again.');
 return {slug:item.slug,title:item.title,markdown:cleanContent(await response.text())};
});
