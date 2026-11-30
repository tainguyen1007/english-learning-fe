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
      <div className="mx-auto w-full max-w-400 flex-1 px-5 py-10">
        {children}
      </div>
      <HomeFooter />
    </div>
  );
}
