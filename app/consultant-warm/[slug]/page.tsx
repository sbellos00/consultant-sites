import { ConsultantTemplateWarm } from "@/components/consultant-template-warm";
import { getConsultantData } from "@/lib/consultant-template/registry";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// Apply warm template theme overrides
function applyWarmTheme(data: ConsultantTemplateData): ConsultantTemplateData {
  return {
    ...data,
    theme: {
      ...data.theme,
      accentColor: "#c45d35", // Terracotta
    },
  };
}

export default async function ConsultantTemplateWarmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data, source } = await getConsultantData(slug);

  if (!data) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-stone-800 mb-4">Consultant Not Found</h1>
          <p className="text-stone-500">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  const themedData = applyWarmTheme(data);

  return <ConsultantTemplateWarm data={themedData} />;
}
