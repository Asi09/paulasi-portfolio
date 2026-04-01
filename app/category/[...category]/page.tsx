import CategoryPage from "@/components/features/CategoryPage";

type Params = {
  params: {
    category: string[];
  };
};

export default function CategoryCatchAllPage({ params }: Params) {
  return <CategoryPage segments={params.category} />;
}
