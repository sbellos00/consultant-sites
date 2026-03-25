import { ConsultantTemplatePlayful } from "@/components/consultant-template-playful";
import { getConsultantData } from "@/lib/consultant-template/registry";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";

// Apply playful template theme overrides
function applyPlayfulTheme(data: ConsultantTemplateData): ConsultantTemplateData {
  return {
    ...data,
    theme: {
      ...data.theme,
      accentColor: data.theme.accentColor || "#7c3aed", // Purple - playful and energetic
    },
  };
}

export default async function ConsultantTemplatePlayfulPage({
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
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">Consultant Not Found</h1>
          <p className="text-zinc-500">
            No data found for consultant: {slug}
          </p>
        </div>
      </div>
    );
  }

  const themedData = applyPlayfulTheme(data);

  return <ConsultantTemplatePlayful data={themedData} />;
}
