import { TeamType } from "@/types/team";
import { Dictionary } from "@/i18n";
import SingleTeam from "./SingleTeam";

const teamData: TeamType[] = [
  {
    id: 1,
    name: "Giang Nguyen",
    designation:
      "Founder @ Vieomics | Ex-DNAnexus | Scaling Multi-Omics Infrastructure & AI",
    image: "/images/team/giangnguyen.png",
    facebookLink: "https://www.facebook.com/omicslab",
    twitterLink: "/#",
    instagramLink: "/#",
    linkedinLink: "",
    scholarLink: "https://scholar.google.com/citations?hl=en&user=23JI1U8AAAAJ",
  },
];

const Team = ({ dict }: { dict: Dictionary }) => {
  const { team } = dict.aboutPage;
  return (
    <section id="team" className="section-pad rule-top">
      <div className="page-width">
        <h2 className="display-lg text-ink">{team.title}</h2>

        <div className="mt-16 space-y-20">
          {teamData.map((member, index) => {
            const copy = team.members[index];

            return (
              <article
                key={member.id}
                className="border-line grid gap-10 border-t pt-10 md:grid-cols-[minmax(220px,280px)_1fr] md:gap-16"
              >
                <SingleTeam team={member} />

                <div>
                  <h3 className="display-md text-ink">{member.name}</h3>
                  <p className="micro-label text-muted mt-3 leading-relaxed">
                    {copy?.designation ?? member.designation}
                  </p>

                  {copy?.quote && copy.quote.length > 0 && (
                    <blockquote className="border-line bg-paper-light border-t-ink mt-8 border border-t-4 p-6 sm:p-10">
                      <span
                        aria-hidden="true"
                        className="font-display text-line block text-6xl leading-none select-none sm:text-7xl"
                      >
                        “
                      </span>
                      <div className="mt-2 max-w-[72ch] space-y-5">
                        {copy.quote.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-lg leading-relaxed text-ink sm:text-xl"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                      <footer className="mt-8 flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="bg-ink h-px w-8"
                        />
                        <p className="text-sm font-semibold text-ink">
                          {copy.quoteAttribution}
                        </p>
                      </footer>
                    </blockquote>
                  )}

                  {copy?.publications && copy.publications.length > 0 && (
                    <div className="mt-10">
                      <h4 className="micro-label text-muted">
                        {team.publicationsTitle}
                      </h4>

                      <ol className="border-line mt-5 border-t">
                        {[...copy.publications]
                          .sort((a, b) => Number(b.year) - Number(a.year))
                          .map((publication) => (
                            <li
                              key={publication.href}
                              className="border-line border-b py-5"
                            >
                              <p className="text-base leading-snug font-medium text-ink">
                                <a
                                  href={publication.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="decoration-accent underline-offset-4 transition-colors hover:underline"
                                >
                                  {publication.title}
                                  <span aria-hidden="true" className="ml-1">
                                    ↗
                                  </span>
                                </a>
                              </p>
                              <p className="mt-2 text-sm text-muted">
                                {publication.authors}
                              </p>
                              <p className="mt-1 text-sm text-muted">
                                <em>{publication.venue}</em>
                                {publication.details
                                  ? `, ${publication.details}`
                                  : ""}{" "}
                                ({publication.year})
                              </p>
                            </li>
                          ))}
                      </ol>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
