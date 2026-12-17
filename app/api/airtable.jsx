import Airtable from "airtable";
console.log("AIRTABLE_TOKEN present:", !!process.env.AIRTABLE_TOKEN);
Airtable.configure({apiKey:process.env.AIRTABLE_TOKEN});
export const base = Airtable.base("appAWxkM5mRWV6N3i");
export const baseRe = Airtable.base("appcPbBOSvndQkySd");
export const enForm = base("counsellorForm");
export const table = base("Sheet2");