import {createFileRoute} from '@tanstack/react-router';
import {PageHero,FinalCTA} from '@/components/site';
import {photos,pageHead} from '@/lib/travel';
export const Route=createFileRoute('/about')({head:()=>pageHead('Our story','Locally owned Tanzanian journeys, thoughtfully planned by Relax Africa.',photos.elephant,'/about'),component:About});
function About(){return <main><PageHero title="Our home. Your adventure." description="Relax Africa Tours & Safaris is a locally owned Tanzanian travel company." image={photos.elephant} label="GET TO KNOW RELAX AFRICA"/><section className="content-section wrap"><h2>Travel with purpose.</h2><p>Authentic wildlife safaris, Kilimanjaro adventures and Zanzibar escapes, planned by people who call Tanzania home.</p></section><FinalCTA/></main>}
