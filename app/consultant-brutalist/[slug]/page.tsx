import { ConsultantTemplateBrutalist } from "@/components/consultant-template-brutalist";
import { getConsultantData } from "@/lib/consultant-template/registry";

export default async function ConsultantTemplateBrutalistPage({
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
          <h1 className="text-[64px] font-bold text-black tracking-tight mb-4">
            404
          </h1>
          <p className="font-mono text-[12px] uppercase tracking-wider text-black/50">
            Consultant not found: {slug}
          </p>
        </div>
      </div>
    );
  }

  return <ConsultantTemplateBrutalist data={data} />;
}


