import {createFileRoute,notFound} from '@tanstack/react-router';
import {PageHero,TourCard,FinalCTA} from '@/components/site';
import {experiences,pageHead} from '@/lib/travel';
import tours from '@/lib/tour-catalog.json';
export const Route=createFileRoute('/categories/$slug')({loader:({params})=>{const item=experiences.find(x=>x.slug===params.slug);if(!item)throw notFound();return item;},head:({loaderData:x})=>pageHead(x?.name??'Experiences',x?.description??'Explore Tanzania with Relax Africa.',x?.image,x?`/categories/${x.slug}`:undefined),errorComponent:()=> <main className="form-page wrap"><h1>Unable to load this experience</h1></main>,notFoundComponent:()=> <main className="form-page wrap"><h1>Experience not found</h1></main>,component:Category});
function Category(){const x=Route.useLoaderData();return <main><PageHero title={x.name} description={x.description} image={x.image} label={x.label}/><section className="content-section wrap"><div className="tour-grid">{tours.filter(t=>t.category===x.slug).map(t=><TourCard key={t.slug} tour={t}/>)}</div></section><FinalCTA/></main>}
