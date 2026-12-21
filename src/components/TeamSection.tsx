import { TEAM } from '../data/content';

export function TeamSection() {
  return (
    <section
      id="team"
      className="bg-[#F2EEE6] text-[#171614] py-24 md:py-32"
      aria-labelledby="team-heading"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#171614]/12 items-end">
          <div className="lg:col-span-7" data-reveal>
            <p className="font-mono-hud text-[#9A7442] mb-4 flex items-center gap-3">
              <span className="inline-block w-6 h-[1px] bg-[#9A7442]" aria-hidden="true" />
              Leadership &amp; Craftspeople
            </p>
            <h2 id="team-heading" className="display-section text-[#171614]">
              A family-led <em className="font-editorial text-[#9A7442]">team</em> on your site,
              every week.
            </h2>
          </div>

          <div className="lg:col-span-5" data-reveal style={{ ['--i' as string]: 1 }}>
            <p className="text-[1rem] leading-[1.6] text-[#5C5851]">
              When you build with Anderson Homes, you work directly with the leadership who have
              spent over a century combined crafting Melbourne’s inner-eastern and coastal homes.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((member, idx) => (
            <article
              key={member.name}
              data-reveal
              style={{ ['--i' as string]: idx % 3 }}
              className="p-7 rounded-[10px] bg-[#FAF8F4] border border-[#171614]/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono-hud text-[#9A7442] mb-4">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span>{member.tenure}</span>
                </div>
                <h3 className="text-[1.35rem] font-medium tracking-[-0.02em] text-[#171614]">
                  {member.name}
                </h3>
                <p className="mt-1 text-[0.875rem] font-medium text-[#5C5851]">
                  {member.role}
                </p>
                <p className="mt-4 text-[0.925rem] leading-[1.6] text-[#3F3C37]">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
