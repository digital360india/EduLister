import Airtable from "airtable";
Airtable.configure({ apiKey: process.env.NEXT_PUBLIC_AIRTABLE_TOKEN });

export const base = Airtable.base("appelOpbypE2PI6iO");

export const baseRe = Airtable.base("appcPbBOSvndQkySd");
export const enForm = base("counsellorForm");
export const table = base("Sheet2");