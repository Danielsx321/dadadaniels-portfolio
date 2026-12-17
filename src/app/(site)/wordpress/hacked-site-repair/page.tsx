import type { Metadata } from "next";
import { TopicPage } from "@/components/sections/topic-page";
import { getTopic } from "@/content/topics";

const topic = getTopic("hacked-site-repair");

export const metadata: Metadata = {
  title: topic.seoTitle,
  description: topic.seoDescription,
  alternates: { canonical: topic.href },
};

export default function Page() {
  return <TopicPage slug="hacked-site-repair" />;
}
