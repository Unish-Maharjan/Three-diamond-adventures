import TeamGroup from "./TeamGroup";
import TeamParallax from "./TeamParallax";
import {
  GUIDES_TEAM,
  LEADERSHIP_TEAM,
  SUPPORT_TEAM,
} from "./teamData";

export default function Teams() {
  return (
    <TeamParallax>
      <div className="mx-auto max-w-360 space-y-16 mt-10 px-4 sm:px-6 lg:space-y-20 lg:px-8">
        <TeamGroup
          title="Our Leadership"
          subtitle="Guiding our vision and ensuring every journey is exceptional."
          members={LEADERSHIP_TEAM}
          variant="leadership"
          gridClassName="md:grid-cols-3 lg:gap-8"
        />

        <TeamGroup
          title="Our Guides"
          subtitle="Skilled, certified, and passionate about the mountains."
          members={GUIDES_TEAM}
          gridClassName="sm:grid-cols-2 lg:grid-cols-4"
        />

        <TeamGroup
          title="Our Support Team"
          subtitle="The people behind the scenes, making your journey seamless."
          members={SUPPORT_TEAM}
          gridClassName="sm:grid-cols-2 lg:grid-cols-4"
        />
      </div>
    </TeamParallax>
  );
}
