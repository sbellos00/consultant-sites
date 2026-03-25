// Consultant Template - Reusable website template for consultants
// 
// Usage:
// 1. Create a data file with your consultant's content (see lib/consultant-template/data/laurie-gagnon.ts)
// 2. Import and use the ConsultantTemplate component with your data
//
// Example:
// import { ConsultantTemplate } from "@/components/consultant-template";
// import { myConsultantData } from "@/lib/consultant-template/data/my-consultant";
// 
// export default function MyConsultantPage() {
//   return <ConsultantTemplate data={myConsultantData} />;
// }

export { ConsultantTemplate } from "./ConsultantTemplate";
export * from "./shared";
export * from "./sections";

