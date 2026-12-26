import type { Post } from "../posts";
import { dental } from "./ai-receptionist-for-dental-clinics";
import { vets } from "./ai-receptionist-for-veterinary-clinics";
import { mechanics } from "./ai-receptionist-for-mechanic-workshops";
import { restaurants } from "./ai-phone-answering-for-restaurants";
import { salons } from "./ai-receptionist-for-hair-and-beauty-salons";
import { alliedHealth } from "./appointment-booking-automation-allied-health";
import { whatsapp } from "./whatsapp-and-messenger-ai-for-australian-businesses";
import { acccAi } from "./accc-consumer-law-and-ai-customer-service";
import { jobSoftware } from "./servicem8-simpro-tradify-automation-guide";
import { xeroBills } from "./supplier-bill-automation-for-xero";
import { reminderCalls } from "./ai-appointment-reminder-calls-australia";
import { reviews } from "./ai-replies-to-google-reviews-australia";
import { readiness } from "./ai-automation-readiness-checklist-small-business";
import { accentTesting } from "./testing-an-ai-receptionist-on-australian-accents";
import { escalation } from "./ai-emergency-call-escalation-rules";
import { brokers } from "./ai-for-mortgage-brokers-australia";
import { ndis } from "./ai-admin-automation-for-ndis-providers";
import { gyms } from "./ai-receptionist-for-gyms-and-fitness-studios";
import { textBack } from "./missed-call-text-back-for-small-business";
import { documents } from "./ai-document-processing-for-small-business";

/** Twenty articles, two a week from 16 February to 22 April 2027. */
export const batch2: Post[] = [
  dental,
  vets,
  mechanics,
  restaurants,
  salons,
  alliedHealth,
  whatsapp,
  acccAi,
  jobSoftware,
  xeroBills,
  reminderCalls,
  reviews,
  readiness,
  accentTesting,
  escalation,
  brokers,
  ndis,
  gyms,
  textBack,
  documents,
];
