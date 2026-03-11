import { notFound } from "next/navigation";
import { getMissionById } from "@/lib/missions/missionData";
import MissionPage from "@/components/MissionPage";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function Mission({ params }: PageProps) {
  const { id } = await params;
  const mission = getMissionById(id);

  if (!mission) {
    notFound();
  }

  return <MissionPage initialMission={mission} />;
}
