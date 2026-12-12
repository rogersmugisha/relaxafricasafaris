import {createFileRoute} from '@tanstack/react-router';
import {pageHead} from '@/lib/travel';
export const Route=createFileRoute('/auth')({head:()=>pageHead('Staff access','Relax Africa authorised staff access.'),component:Staff});
function Staff(){return <main className="form-page wrap"><div className="form-heading"><h1>Staff access</h1><p>The staff sign-in screen is not yet available. Traveller enquiries can be sent from the Plan Your Safari page.</p></div></main>}
