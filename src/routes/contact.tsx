import {createFileRoute} from '@tanstack/react-router';
import {PageHero} from '@/components/site';
import {photos,contact,whatsapp,pageHead} from '@/lib/travel';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Contact us','Speak with the local Relax Africa team about your Tanzania journey.',photos.giraffe,'/contact'),component:Contact});
function Contact(){return <main><PageHero title="Let’s talk travel." description="Speak with our local team about the journey you have in mind." image={photos.giraffe} label="YOUR JOURNEY STARTS WITH A HELLO"/><section className="content-section wrap contact-details"><h2>Get in touch</h2><p>{contact.address}</p><a href={`tel:${contact.phone.replaceAll(' ','')}`}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><a className="button" href={whatsapp()} target="_blank" rel="noreferrer">Chat on WhatsApp</a></section></main>}
