import { redirect } from "next/navigation";
// « Ma fac » est intégré à la page Modules.
export default async function MaFac(props: { searchParams: Promise<{ s?: string }> }) {
  const searchParams = await props.searchParams;
  redirect(searchParams.s ? `/app/supports?s=${encodeURIComponent(searchParams.s)}` : "/app/supports");
}
