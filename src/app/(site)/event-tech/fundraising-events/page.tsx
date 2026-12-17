import type { Metadata } from "next";
import { QrCheckin } from "@/components/sections/qr-checkin";
import { TopicPage } from "@/components/sections/topic-page";
import { getTopic } from "@/content/topics";

const topic = getTopic("fundraising-events");

export const metadata: Metadata = {
  title: topic.seoTitle,
  description: topic.seoDescription,
  alternates: { canonical: topic.href },
};

export default function Page() {
  return (
    <TopicPage slug="fundraising-events">
      <QrCheckin link={{ href: "/event-tech/eventbrite-alternative", label: "Still deciding? Read when owning your ticketing pays off" }} />
    </TopicPage>
  );
}
