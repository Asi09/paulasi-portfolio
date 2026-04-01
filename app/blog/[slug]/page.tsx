import BlogPost from "@/components/features/BlogPost";

type Params = {
  params: {
    slug: string;
  };
};

export const generateStaticParams = () => [
  { slug: "designing-modern-portfolios" },
  { slug: "nextjs-layout-patterns" },
  { slug: "responsive-ui-basics" },
];

export default function BlogSlugPage({ params }: Params) {
  return <BlogPost slug={params.slug} />;
}
