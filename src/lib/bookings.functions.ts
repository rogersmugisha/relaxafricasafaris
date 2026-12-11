import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { bookingSchema,statuses } from './booking-schema';
export const submitEnquiry=createServerFn({method:'POST'}).inputValidator((d:unknown)=>bookingSchema.parse(d)).handler(async({data})=>{
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const reference=`RA-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
 const {website: _website,...fields}=data;
 const {data:row,error}=await supabaseAdmin.from('booking_requests').insert({...fields,reference}).select('reference').single();
 if(error?.code==='23505'){
  const {data:existing}=await supabaseAdmin.from('booking_requests').select('reference').eq('submission_key',data.submission_key).eq('email',data.email).single();
  if(existing)return {reference:existing.reference};
 }
 if(error||!row){console.error('Enquiry storage failed',error?.code);throw new Error('Your enquiry could not be saved. Please try again or contact us on WhatsApp.');}
 return {reference:row.reference};
});
export const listEnquiries=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator((d:unknown)=>z.object({q:z.string().max(200).default(''),status:z.string().default(''),arrival:z.string().default('')}).parse(d)).handler(async({data,context})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(!allowed)throw new Error('Your account is not authorised for staff access.');
 let query=context.supabase.from('booking_requests').select('*').order('created_at',{ascending:false}).limit(100);
 if(data.status)query=query.eq('status',data.status);
 if(data.arrival)query=query.gte('arrival_date',data.arrival);
 if(data.q){const clean=data.q.replace(/[^\w\s@.\-]/g,'');query=query.or(`full_name.ilike.%${clean}%,email.ilike.%${clean}%,reference.ilike.%${clean}%,package_name.ilike.%${clean}%`);}
 const {data:rows,error}=await query;if(error)throw new Error('Unable to load enquiries.');return rows??[];
});
export const updateEnquiry=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((d:unknown)=>z.object({id:z.string().uuid(),status:z.enum(statuses),internal_notes:z.string().max(10000)}).parse(d)).handler(async({data,context})=>{
 const {data:allowed}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});if(!allowed)throw new Error('Staff access required.');
 const {error}=await context.supabase.from('booking_requests').update({status:data.status,internal_notes:data.internal_notes}).eq('id',data.id);if(error)throw new Error('Unable to save changes.');return {success:true};
});
