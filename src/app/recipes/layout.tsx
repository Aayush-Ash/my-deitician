import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Recipes — Filterable Clinical Nutrition Library',
  description:
    'Browse PCOS-friendly, gut-healing, and metabolism-supporting Indian whole-food recipes and super drinks by Lovneet Batra.',
  alternates: {
    canonical: '/recipes',
  },
  openGraph: {
    title: 'Filterable Recipe Library | Nutrition by Lovneet',
    description: 'Simple, delicious recipes balanced for hormones, gut health, and family meals.',
    url: '/recipes',
  },
};

export default function RecipesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
