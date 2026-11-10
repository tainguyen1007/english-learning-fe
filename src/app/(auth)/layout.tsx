import HomeFooter from "@/components/Home/home-footer";
import HomeHeader from "@/components/Home/home-header";

export default async function PageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <HomeHeader />
      <div className="flex-1 py-20 max-w-400 mx-auto">{children}</div>
      <HomeFooter />
    </div>
  );
}
