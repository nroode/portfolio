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
    <div className={`flex flex-col gap-16 md:gap-24 ${className}`}>
      {features.map(({ title, problem, solution, video }) => (
        <article
          key={title}
          className="md:grid md:grid-cols-[1fr_18rem] md:gap-16 items-center"
        >
          <div className="max-w-xl">
            <h3 className="project-title mb-4">{title}</h3>
            <DetailList
              items={[
                { label: "problem", content: problem },
                { label: "solution", content: solution },
              ]}
            />
          </div>
          {video && (
            <BrowserFrame className="mt-8 md:mt-0 max-w-72 mx-auto">
              <LoopingVideo src={video.src} poster={video.poster} label={title} />
            </BrowserFrame>
          )}
        </article>
      ))}
    </div>
  );
}
