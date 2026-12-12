import {createFileRoute,Link} from '@tanstack/react-router';
import articles from '@/lib/article-catalog.json';
import {PageHero} from '@/components/site';
import {photos,pageHead} from '@/lib/travel';
export const Route=createFileRoute('/category/tanzania-safari-blog')({head:()=>pageHead('Travel journal','Tanzania travel stories and planning advice from Relax Africa.',photos.migration,'/category/tanzania-safari-blog'),component:Journal});
function Journal(){return <main><PageHero title="The travel journal." description="Tanzania stories and practical inspiration for your next journey." image={photos.migration} label="FROM OUR HOME TO YOUR JOURNEY"/><section className="content-section wrap article-grid">{articles.map(x=><article key={x.slug} className="article-card"><h3>{x.title}</h3><Link className="text-link" to="/$slug" params={{slug:x.slug}}>Read article</Link></article>)}</section></main>}
