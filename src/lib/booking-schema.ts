import { z } from 'zod';
const text = z.string().trim().min(1,'Please complete this field.').max(200);
export const bookingSchema = z.object({
 submission_key:z.string().uuid(), package_name:text, experience:text, destination:text,
 arrival_date:z.iso.date(), departure_date:z.iso.date(), adults:z.number().int().min(1).max(30), children:z.number().int().min(0).max(20),
 accommodation:text, budget:text, full_name:text, email:z.email().max(254),country:text,phone:z.string().trim().min(5).max(40),requests:z.string().trim().max(4000),website:z.string().max(0,'Unable to submit this request.'),
}).refine(d=>d.departure_date>=d.arrival_date,{message:'Departure must be on or after arrival.',path:['departure_date']});
export type BookingInput=z.infer<typeof bookingSchema>;
export const statuses=['pending','contacted','quoted','confirmed','cancelled'] as const;
export function csvCell(value:unknown){const s=String(value??'');return '"'+(/^[=+\-@\t\r]/.test(s)?"'"+s:s).replaceAll('"','""')+'"';}
