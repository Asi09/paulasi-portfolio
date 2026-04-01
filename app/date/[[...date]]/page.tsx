import DateFilterPage from "@/components/features/DateFilterPage";

type Params = {
  params: {
    date?: string[];
  };
};

export default function DateFilterCatchAllPage({ params }: Params) {
  return <DateFilterPage segments={params.date} />;
}
