import { ConsultantTemplate } from "@/components/consultant-template";
import { getConsultantData } from "@/lib/consultant-template/registry";

export default async function ConsultantTemplatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data, source } = await getConsultantData(slug);

  if (!data) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-white mb-4">Consultant Not Found</h1>
          <p className="text-neutral-400">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <ConsultantTemplate data={data} />
    </>
  );
}

