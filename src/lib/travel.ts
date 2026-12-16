import hero from '@/assets/hero.asset.json';
import elephant from '@/assets/elephant.asset.json';
import wildlife from '@/assets/wildlife.asset.json';
import migration from '@/assets/migration.asset.json';
import mountain from '@/assets/mountain.asset.json';
import zanzibar from '@/assets/zanzibar.asset.json';
import culture from '@/assets/culture.asset.json';
import daytrip from '@/assets/daytrip.asset.json';
import giraffe from '@/assets/giraffe.asset.json';
import logo from '@/assets/logo.asset.json';
export const photos = { hero:hero.url, elephant:elephant.url, wildlife:wildlife.url, migration:migration.url, mountain:mountain.url, zanzibar:zanzibar.url, culture:culture.url, daytrip:daytrip.url, giraffe:giraffe.url, logo:logo.url };
export const contact = { phone:'+255 624 050 652', email:'relaxafricatourssafaris@gmail.com', whatsapp:'255624050652', address:'Arusha / Moshi, Tanzania' };
export function whatsapp(message = 'Hello Relax Africa, I would like to plan a Tanzania journey.') { return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`; }
export const experiences = [
 {slug:'tanzania-safaris',name:'Tanzania Wildlife Safaris',short:'Tanzania Safaris',label:'INTO THE WILD',headline:'Explore the Wonders of Africa',description:'Private and small-group safaris with great guides, real comfort, and extraordinary wildlife encounters.',image:photos.wildlife,places:'Serengeti · Ngorongoro · Tarangire'},
 {slug:'trekking',name:'Mount Kilimanjaro Treks',short:'Kilimanjaro Treks',label:'ABOVE THE CLOUDS',headline:'Climb Kilimanjaro with Local Experts',description:'Safe routes, strong crew support, and smooth planning from start to summit.',image:photos.mountain,places:'Machame · Lemosho · Rongai'},
 {slug:'zanzibar',name:'Zanzibar Beach Holidays',short:'Zanzibar Holidays',label:'A SLOWER KIND OF ADVENTURE',headline:'Relax in Zanzibar',description:'Sunset beaches, Stone Town discoveries and time to truly unwind. An island escape at your own pace.',image:photos.zanzibar,places:'Stone Town · Nungwi · Kendwa'},
 {slug:'cultural-tours',name:'Cultural Tours',short:'Cultural Tours',label:'MEANINGFUL CONNECTIONS',headline:'Discover Tanzania, Beyond the Wildlife',description:'Maasai cultural visits, local communities and authentic Tanzania heritage, guided by people who call it home.',image:photos.culture,places:'Local communities · Tanzania heritage'},
 {slug:'day-trips',name:'Tanzania Day Trips',short:'Day Trips',label:'SMALL JOURNEYS, LASTING MEMORIES',headline:'A Day to Remember',description:'Discover Arusha, Materuni and Chemka Hot Springs. Make a little more of your time in Tanzania.',image:photos.daytrip,places:'Arusha · Materuni · Hot Springs'},
];
export const destinations = [
 {slug:'serengeti',name:'Serengeti National Park',image:photos.migration,description:'Endless plains, extraordinary predators and the great wildebeest migration.',category:'tanzania-safaris'},
 {slug:'ngorongoro',name:'Ngorongoro Crater',image:photos.wildlife,description:'A remarkable natural amphitheatre and one of Tanzania’s most rewarding wildlife destinations.',category:'tanzania-safaris'},
 {slug:'tarangire',name:'Tarangire National Park',image:photos.elephant,description:'Ancient baobab trees and elephant herds around the life-giving Tarangire River.',category:'tanzania-safaris'},
 {slug:'lake-manyara',name:'Lake Manyara',image:photos.giraffe,description:'Groundwater forests, an alkaline lake and impressive birdlife.',category:'tanzania-safaris'},
 {slug:'kilimanjaro',name:'Mount Kilimanjaro',image:photos.mountain,description:'From rainforest trails to the summit of Africa, an adventure with expert local support.',category:'trekking'},
 {slug:'zanzibar',name:'Zanzibar',image:photos.zanzibar,description:'Indian Ocean beaches, historic Stone Town and an unhurried island rhythm.',category:'zanzibar'},
];
export const featuredSlugs = ['7-days-tanzania-wildlife-safari','the-best-8-day-safari-holiday','7-days-kenya-and-tanzania-fly-in','5-days-tanzania-wildlife-safari','7-day-honeymooners-comfort-safari'];
export const whyUs = ['Trusted local safari experts','Experienced local guides','Carefully selected accommodation','Flexible itineraries','Reliable support','Responsible tourism'];
export function pageHead(title:string,description:string,image?:string,path?:string) {return { meta:[{title:`${title} | Relax Africa Tours & Safaris`},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},...(path?[{property:'og:url',content:`https://relax-africa-safari-journeys.lovable.app${path}`}]:[]),{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])],...(path?{links:[{rel:'canonical',href:`https://relax-africa-safari-journeys.lovable.app${path}`}]}:{})};}
