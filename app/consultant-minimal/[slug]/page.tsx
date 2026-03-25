import { ConsultantTemplateMinimal } from "@/components/consultant-template-minimal";
import { getConsultantData } from "@/lib/consultant-template/registry";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// Apply minimal template theme overrides
function applyMinimalTheme(data: ConsultantTemplateData): ConsultantTemplateData {
  return {
    ...data,
    theme: {
      ...data.theme,
      accentColor: "#18181b", // Zinc-900 - clean and minimal
    },
  };
}

export default async function ConsultantTemplateMinimalPage({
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
          <h1 className="text-4xl font-medium text-zinc-900 mb-4">Consultant Not Found</h1>
          <p className="text-zinc-500">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  const themedData = applyMinimalTheme(data);

  return <ConsultantTemplateMinimal data={themedData} />;
}
