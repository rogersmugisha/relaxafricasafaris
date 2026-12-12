import {createFileRoute,Link,notFound} from '@tanstack/react-router';
import ReactMarkdown from 'react-markdown';
import {getContent} from '@/lib/content.functions';
import {PageHero} from '@/components/site';
import {photos,pageHead} from '@/lib/travel';
import tours from '@/lib/tour-catalog.json';
export const Route=createFileRoute('/booking/$slug')({loader:async({params})=>{const tour=tours.find(x=>x.slug===params.slug);if(!tour)throw notFound();const content=await getContent({data:{slug:params.slug}});if(!content)throw notFound();return {tour,content};},head:({loaderData:d})=>pageHead(d?.tour.title??'Safari itinerary',d?.tour.description??'Explore our Tanzania journeys.',d?.tour.image,d?`/booking/${d.tour.slug}`:undefined),errorComponent:()=> <main className="form-page wrap"><h1>This itinerary could not load</h1><p>Please refresh or contact our team.</p></main>,notFoundComponent:()=> <main className="form-page wrap"><h1>Itinerary not found</h1></main>,component:Booking});
function Booking(){const {tour,content}=Route.useLoaderData();return <main><PageHero title={tour.title} description={tour.description} image={tour.image||photos.hero} label={tour.duration}/><section className="content-section wrap package-layout"><div className="prose"><ReactMarkdown>{content.markdown}</ReactMarkdown></div><aside className="booking-panel"><h3>Make this journey yours.</h3><p>Our local team can help you plan around your travel dates and interests.</p><Link className="button" to="/plan" search={{package:tour.title}}>Enquire about this journey</Link></aside></section></main>}
