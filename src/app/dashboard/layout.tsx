import TopAppBar from "@/components/TopAppBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        overflow: "hidden",
        flexDirection: "column",
        backgroundColor: "#f5f5f5",
      }}
    >
      <TopAppBar />

      {children}
    </div>
  );
}
