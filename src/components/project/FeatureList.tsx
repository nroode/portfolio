import type { StaticImageData } from "next/image";
import DetailList from "@/components/detailList/DetailList";
import BrowserFrame from "./BrowserFrame";
import LoopingVideo from "./LoopingVideo";

export interface ProjectFeature {
  title: string;
  problem: string;
  solution: string;
  video?: { src: string; poster: StaticImageData };
}

export default function FeatureList({
  features,
  className = "",
}: {
  features: ProjectFeature[];
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-16 md:grid md:grid-cols-2 md:gap-x-16 md:gap-y-10 ${className}`}
    >
      {features.map(({ title, problem, solution, video }) => (
        <article
          key={title}
          className={`flex flex-col gap-8 md:grid md:grid-rows-subgrid ${video ? "md:row-span-2" : ""}`}
        >
          <div>
            <h3 className="font-secondary font-light italic lowercase text-2xl md:text-5xl mb-4">{title}</h3>
            <DetailList
              items={[
                { label: "problem", content: problem },
                { label: "solution", content: solution },
              ]}
            />
          </div>
          {video && (
            <BrowserFrame className="max-w-80 mx-auto self-start">
              <LoopingVideo src={video.src} poster={video.poster} label={title} />
            </BrowserFrame>
          )}
        </article>
      ))}
    </div>
  );
}
