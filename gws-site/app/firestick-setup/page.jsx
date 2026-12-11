import InstallPage from "@/app/install/page";

export const metadata = {
  title: "Firestick & Google TV Setup — GWS Streamer | Great White Streams",
  description:
    "Member setup guide for installing GWS Streamer on Firestick or Google TV.",
};

export default function FirestickSetupPage({ searchParams }) {
  return <InstallPage searchParams={{ ...searchParams, device: searchParams?.device || "firestick" }} />;
}
