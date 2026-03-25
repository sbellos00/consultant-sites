import { ConsultantTemplateApple } from "@/components/consultant-template-apple";
import { getConsultantData } from "@/lib/consultant-template/registry";

export default async function ConsultantTemplateApplePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data, source } = await getConsultantData(slug);

  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-[#1d1d1f] mb-4 tracking-tight">
            Consultant Not Found
          </h1>
          <p className="text-[#86868b]">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  return <ConsultantTemplateApple data={data} />;
}

