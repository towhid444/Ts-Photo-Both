import { Profession, AppConfig } from './types';

export const DEFAULT_PROFESSIONS: Profession[] = [
  {
    id: 'doctor',
    title: 'ডাক্তার (Doctor)',
    icon: '🩺',
    promptShort: 'Preserve the uploaded person’s face. Turn them into a professional hospital doctor wearing a white coat and stethoscope, standing in a modern hospital ward, photorealistic, high-resolution.',
    promptDetailed: 'Preserve the uploaded person’s face and identity exactly; change only clothing and background. Make them a professional doctor: white lab coat, stethoscope around neck, ID badge, neat hairstyle, calm confident expression, hospital corridor or consultation room as background with soft depth of field. Photorealistic, natural skin tones, high-resolution, well-lit, no sunglasses, no heavy makeup, no other people in frame.'
  },
  {
    id: 'engineer',
    title: 'ইঞ্জিনিয়ার (Engineer)',
    icon: '👷',
    promptShort: 'Preserve face. Transform into a civil/industrial engineer: wearing a safety helmet (white or yellow), high-visibility vest, holding blueprints or tablet, construction site or control room background, photorealistic, high-resolution.',
    promptDetailed: 'Preserve face and identity. Outfit: safety helmet, reflective vest, rolled blueprints or tablet in hand. Background: construction site with cranes or an engineering control room with monitors. Expression: focused, professional. Lighting natural, photorealistic, crisp details on clothing textures, no face obstruction, high-resolution.'
  },
  {
    id: 'teacher',
    title: 'শিক্ষক (Teacher)',
    icon: '📚',
    promptShort: 'Preserve face. Make them a school teacher in a classroom: formal shirt/saree, holding a textbook, blackboard behind with neat handwritten notes, friendly expression, photorealistic.',
    promptDetailed: 'Keep the person’s face unchanged. Change outfit to teacher-appropriate attire (shirt and tie or saree/blouse), hold a textbook or marker, background classroom with blackboard/whiteboard showing simple lesson lines, warm friendly expression, natural lighting, photorealistic, high-resolution.'
  },
  {
    id: 'lawyer',
    title: 'আইনজীবী (Lawyer)',
    icon: '⚖️',
    promptShort: 'Preserve face. Transform into a professional lawyer: dark suit, tie, holding legal folder, courtroom or law library background, confident expression, photorealistic.',
    promptDetailed: 'Maintain identity. Dress them in a well-fitted dark suit (or traditional lawyer attire if preferred), holding legal documents or a folder, background: courtroom or law library shelves. Expression: composed and authoritative. Photorealistic, high-resolution, neutral lighting, no jewelry or flashy accessories.'
  },
  {
    id: 'pilot',
    title: 'পাইলট (Pilot)',
    icon: '✈️',
    promptShort: 'Preserve face. Make them an airline pilot in uniform (with epaulettes), cockpit background or tarmac, confident smile, photorealistic, high-resolution.',
    promptDetailed: 'Preserve identity. Outfit: pilot uniform with visible epaulettes and wings badge. Background: cockpit with instrument panels (slightly blurred) or airplane tarmac. Expression: professional and approachable. Photorealistic, accurate uniform details, high-resolution.'
  },
  {
    id: 'police',
    title: 'পুলিশ (Police)',
    icon: '👮',
    promptShort: 'Preserve face. Make them a police officer in uniform with badge, urban street or police station background, firm but calm expression, photorealistic.',
    promptDetailed: 'Preserve identity. Dress: official police uniform, visible badge, radio or belt gear modestly shown. Background: patrol car or police station. Expression: authoritative and calm. Photorealistic, no weapons prominently displayed, high-resolution.'
  },
  {
    id: 'army',
    title: 'সেনাবাহিনী (Army)',
    icon: '🎖️',
    promptShort: 'Preserve face. Convert into an army officer in uniform (no weapons visible), salute or standing posture, military base or flag background, photorealistic.',
    promptDetailed: 'Preserve identity. Uniform: formal service uniform with insignia, but do not show weapons. Background: flag or base in soft focus. Expression respectful and disciplined. Photorealistic, high-resolution.'
  },
  {
    id: 'journalist',
    title: 'সাংবাদিক (Journalist)',
    icon: '🎤',
    promptShort: 'Preserve face. Make them a field journalist: smart casual outfit, holding microphone or camera, news van or press background, photorealistic.',
    promptDetailed: 'Keep face unchanged. Outfit: blazer or smart-casual, hold a microphone with logo or a camera. Background: press conference scene or on-location with blurred crowd. Expression: engaged, professional. Photorealistic, high-resolution.'
  },
  {
    id: 'developer',
    title: 'ডেভেলপার (Developer)',
    icon: '💻',
    promptShort: 'Preserve face. Make them a developer at a desk with laptop, dual monitors showing code, casual hoodie or shirt, modern home/office background, photorealistic.',
    promptDetailed: 'Preserve identity. Outfit: casual hoodie/shirt. Background: desk with laptop and monitors (code visible but generic), coffee mug. Expression: focused, thoughtful. Photorealistic, high-resolution, natural indoor lighting.'
  },
  {
    id: 'photographer',
    title: 'ফটোগ্রাফার (Photographer)',
    icon: '📷',
    promptShort: 'Preserve face. Turn into a professional photographer with camera gear (DSLR), wearing a camera strap, outdoor photoshoot background, photorealistic.',
    promptDetailed: 'Preserve identity. Gear: DSLR camera in hand or around neck, camera bag visible. Background: outdoor shoot location or studio. Expression: creative, concentrated. Photorealistic, high-resolution.'
  }
];

export const DEFAULT_CONFIG: AppConfig = {
  creditCost: 100,
  initialCredits: 500,
  professions: DEFAULT_PROFESSIONS
};

export const MODIFIERS = [
  "photorealistic, ultra-detailed, 4k quality",
  "soft depth of field, cinematic lighting",
  "no sunglasses, no heavy makeup",
  "slightly smiling expression",
  "neutral professional expression"
];
