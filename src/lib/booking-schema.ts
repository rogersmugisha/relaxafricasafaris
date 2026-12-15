import { z } from 'zod';
const text = z.string().trim().min(1,'Please complete this field.').max(200);
export const accommodationLevels=['Camping','Budget','Mid-range','Luxury','Premium luxury','Please advise'] as const;
export const bookingSchema = z.object({
 submission_key:z.string().uuid(), package_name:text, experience:text, destination:text,
 arrival_date:z.iso.date('Choose a preferred arrival date.'), departure_date:z.iso.date('Choose a preferred departure date.'), flexible_dates:z.boolean().default(false),
 adults:z.number().int().min(1).max(30), children:z.number().int().min(0).max(20),children_ages:z.array(z.number().int().min(0).max(17)).max(20).default([]),
 accommodation:z.enum(accommodationLevels), budget:text, full_name:text, email:z.email('Enter a valid email address.').max(254),country:text,phone:z.string().trim().min(5,'Enter a contact telephone number.').max(40),whatsapp:z.string().trim().max(40).default(''),requests:z.string().trim().max(4000),website:z.string().max(0,'Unable to submit this request.'),
}).refine(d=>d.departure_date>=d.arrival_date,{message:'Departure must be on or after arrival.',path:['departure_date']}).refine(d=>d.children_ages.length===d.children,{message:'Please give an age for each child.',path:['children_ages']});
export type BookingInput=z.infer<typeof bookingSchema>;
export const statuses=['pending','contacted','quoted','confirmed','cancelled'] as const;
export function csvCell(value:unknown){const s=String(value??'');return '"'+(/^\s*[=+\-@\t\r]/.test(s)?"'"+s:s).replaceAll('"','""')+'"';}
