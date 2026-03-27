import { VideoRoom } from "@/components/VideoRoom";

export default function RoomPage({ params }: { params: { id: string } }) {
  return (
    <div className="w-full min-h-screen bg-black text-white relative z-50">
      <VideoRoom appointmentId={params.id} />
    </div>
  );
}
