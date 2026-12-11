import InstallPage from "@/app/install/page";

export const metadata = {
  title: "Firestick & Google TV Setup — GWS Streamer | Great White Streams",
  description:
    "Install GWS Streamer v2.13.4 on Firestick or Google TV with Downloader code 2354198.",
};

export default function FirestickSetupPage({ searchParams }) {
  return <InstallPage searchParams={{ ...searchParams, device: searchParams?.device || "firestick" }} />;
}
