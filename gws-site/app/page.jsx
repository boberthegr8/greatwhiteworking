import HomeExperience from "@/components/HomeExperience";

export default function Home() {
  const tg = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_URL || "#";
  return <HomeExperience telegramUrl={tg} />;
}
