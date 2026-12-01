import InvitationExperience from "@/components/InvitationExperience";
import AudioPlayer from "@/components/features/AudioPlayer";
import weddingData from "@/util/data/wedding-data.json";

export async function generateMetadata() {
  const baseUrl = weddingData.websiteUrl.endsWith('/') ? weddingData.websiteUrl.slice(0, -1) : weddingData.websiteUrl;
  const imageUrl = `${baseUrl}/assets/images/social-share.png`;

  const hostName =
    weddingData.person?.name ||
    `${weddingData.couple?.bride?.name?.split(' ')[0] || 'Shivani'} & ${weddingData.couple?.groom?.name?.split(' ')[0] || 'Swapnil'}`;
  const eventType = weddingData.eventType || 'Reception Ceremony';
  const title = `${hostName}'s ${eventType}`;
  const date = weddingData.celebrations?.[0]?.date || "December 19, 2026";
  const time = weddingData.celebrations?.[0]?.time || "07:00 PM";
  const venue = weddingData.celebrations?.[0]?.venue || "";
  const description = `Join us in celebrating! ${date} at ${time}${venue ? ` • ${venue}` : ""}. Click here for event details and to RSVP.`;

  return {
    metadataBase: new URL(baseUrl),
    title: title,
    description: description,
    openGraph: {
      type: 'website',
      url: baseUrl,
      title: title,
      description: description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} Invitation`
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: [imageUrl],
    }
  };
}

export const viewport = {
  themeColor: '#6B0D1E',
};

export default function Home() {
  return (
    <main className="w-full h-full overflow-hidden bg-black relative">
      <InvitationExperience weddingData={weddingData} />
      <AudioPlayer musicUrl="/assets/music/music.mp3" autoplay={true} />
    </main>
  );
}
