import { TeamType } from "@/types/team";
import SectionTitle from "../Common/SectionTitle";
import SingleTeam from "./SingleTeam";

const teamData: TeamType[] = [
  {
    id: 1,
    name: "Wildan Frananda",
    designation: "Software Engineer",
    image: "/images/team/wildan.png",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
  {
    id: 2,
    name: "Ahmad Riziq",
    designation: "DevOps Engineer",
    image: "/images/team/riziq.jpeg",
    facebookLink: "/#",
    twitterLink: "/#",
    instagramLink: "/#",
  },
  {
    id: 3,
    name: "Arly Haryanto Pamungkas",
    designation: "DevOps Engineer",
    image: "/images/team/arly.png",
    facebookLink: "/#",
    twitterLink: "https://x.com/arly_bungsu28?s=21",
    instagramLink: "https://www.instagram.com/arly.pamungkas",
  },
];

const Team = () => {
  return (
    <section
      id="team"
      className="overflow-hidden bg-gray-1 pb-12 pt-20 dark:bg-dark-2 lg:pb-[90px] lg:pt-[120px]"
    >
      <div className="container">
        <div className="mb-[60px]">
          <SectionTitle
            subtitle="Tim Kami"
            title="Perkenalkan Tim Kami"
            paragraph="Setiap anggota tim kami membawa keahlian unik dan dedikasi penuh untuk memastikan kesuksesan Anda."
            width="640px"
            center
          />
        </div>

        <div className="-mx-4 flex flex-wrap justify-center">
          {teamData.map((team, i) => (
            <SingleTeam key={i} team={team} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
