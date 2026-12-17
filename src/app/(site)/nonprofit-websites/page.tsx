import type { Metadata } from "next";
import { TopicPage } from "@/components/sections/topic-page";
import { getTopic } from "@/content/topics";

const topic = getTopic("nonprofit-websites");

export const metadata: Metadata = {
  title: topic.seoTitle,
  description: topic.seoDescription,
  alternates: { canonical: topic.href },
};

export default function Page() {
  return <TopicPage slug="nonprofit-websites" />;
}
