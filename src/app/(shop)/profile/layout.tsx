import { ProfileNavbar } from "@/components/ProfileNavbar";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <ProfileNavbar />
      <div className="pt-16">
        {children}
      </div>
    </div>
  );
}