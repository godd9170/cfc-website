import Link from "next/link";
import { HeroActions, OrderFlow } from "../components/OrderWindow";
import Testimonials from "../components/Testimonials";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "../lib/site";

export const metadata = {
  title: 'Local Food from Prince Edward County — Weekly Farm Collective',
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: { title: SITE_NAME, description: SITE_DESCRIPTION, url: SITE_URL },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/cabbage.png`,
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Prince Edward County, Ontario, Canada',
  },
  sameAs: ['https://cfc.localline.ca'],
}

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto w-full max-w-6xl px-6 pb-12 pt-14">
        <div className="relative overflow-hidden rounded-3xl border border-[#e2d8ca] bg-gradient-to-br from-[#fffdf8] to-[#f2e9db] p-8 shadow-[0_12px_32px_rgba(63,50,40,0.08)] md:p-12">
          <img
            src="/apple.png"
            alt=""
            className="pointer-events-none absolute -right-6 -top-4 hidden h-56 w-auto opacity-60 md:block"
          />
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#8a7b69]">
            County Farm Collective
          </p>
          <h2 className="mb-4 max-w-4xl font-amatic text-6xl font-bold leading-tight text-[#3F3228] md:text-8xl">
            PEC&apos;s harvest, in one place.
          </h2>
          <p className="max-w-3xl text-base leading-7 text-[#5f5244] md:text-lg">
            We make it easier to eat real, local food by bringing together
            Prince Edward County growers and makers in one place. Shop exactly
            what you want each week, with no subscriptions, pre-set boxes, or
            ongoing commitments.
          </p>
          <HeroActions />
        </div>
      </section>

      <OrderFlow />

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 pb-14 md:grid-cols-2">
        <article className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
          <img src="/pea.png" alt="" className="mb-3 h-14 w-auto" />
          <h3 className="mb-2 text-xl font-semibold">For customers</h3>
          <p className="mb-5 text-sm leading-6 text-[#6d5f50]">
            Simple weekly ordering, clear pickup/delivery expectations, and
            access to outstanding County producers.
          </p>
          <Link
            href="/customers"
            className="text-sm font-semibold text-brand-primary hover:underline"
          >
            Learn more →
          </Link>
        </article>

        <article className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
          <img src="/mushroom.png" alt="" className="mb-3 h-14 w-auto" />
          <h3 className="mb-2 text-xl font-semibold">For vendors</h3>
          <p className="mb-5 text-sm leading-6 text-[#6d5f50]">
            Stay focused on production while CFC handles merchandising,
            communication, and weekly order flow.
          </p>
          <Link
            href="/vendors"
            className="text-sm font-semibold text-brand-primary hover:underline"
          >
            Learn more →
          </Link>
        </article>
      </section>

      <Testimonials />

      <section className="mx-auto w-full max-w-6xl px-6 pb-14">
        <h2 className="mb-5 text-2xl font-bold tracking-tight text-[#3F3228]">
          News &amp; Updates
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7b69]">
              Holiday Hours
            </p>
            <h3 className="mb-2 text-base font-semibold text-[#3F3228]">
              Taking a break for the holidays
            </h3>
            <p className="mb-3 text-sm leading-6 text-[#5f5244]">
              We won&apos;t be delivering on{" "}
              <span className="font-medium text-[#3F3228]">December 24</span> or{" "}
              <span className="font-medium text-[#3F3228]">December 31</span>{" "}
              so our farmers and team can spend the holidays with their families.
            </p>
            <p className="text-sm leading-6 text-[#5f5244]">
              The last orders of the year will be for{" "}
              <span className="font-medium text-[#3F3228]">
                delivery on December 17
              </span>
              . Ordering reopens{" "}
              <span className="font-medium text-[#3F3228]">
                Sunday, January 3 at noon
              </span>
              . Thank you for supporting local farms this year, and happy
              holidays!
            </p>
          </div>

          <div className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7b69]">
              Back on the Air
            </p>
            <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-[#3F3228]">
              Heard again on
              <img src="/cfm.svg" alt="County 99.3 FM" className="h-5 w-auto" />
            </h3>
            <p className="mb-3 text-sm leading-6 text-[#5f5244]">
              We returned to County 99.3 FM on November 26, 2026 for another
              conversation about the collective with Cheryl McLellan of the
              County Grapevine.
            </p>
            <audio
              controls
              preload="metadata"
              src="/cfm-segment-2026-11.mp3"
              className="mb-3 h-8 w-full"
            >
              Your browser does not support the audio element.
            </audio>
            <a
              href="https://www.993countyfm.ca/podcast/?source=69473&mp3=podcast.993countyfm.ca:8000/Archive/CountyFM-Archive_2026-11-26_Thu_12.mp3"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[#2F5D50] hover:underline"
            >
              Full show →
            </a>
          </div>

          <div className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7b69]">
              Out in the Community
            </p>
            <h3 className="mb-2 text-base font-semibold text-[#3F3228]">
              Pop-up at the Picton Farmers Market
            </h3>
            <img
              src="/picton-farmers-market.jpeg"
              alt="Mike and Hank at the County Farm Collective booth at the Picton Farmers Market"
              className="mb-3 w-full rounded-xl object-cover"
            />
            <p className="mb-3 text-sm leading-6 text-[#5f5244]">
              On{" "}
              <span className="font-medium text-[#3F3228]">Sunday, October 18</span>{" "}
              we set up at the{" "}
              <a
                href="https://maps.google.com/?q=Picton+Farmers+Market,+Picton,+ON"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2F5D50] hover:underline"
              >
                Picton Farmers Market
              </a>
              {" "}for a County Farm Collective pop-up.
            </p>
            <p className="text-sm leading-6 text-[#5f5244]">
              Thanks to everyone who stopped by to meet the team, ask about
              weekly ordering, and hear about the farms behind the collective.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7b69]">
              In the Press
            </p>
            <h3 className="mb-2 text-base font-semibold text-[#3F3228]">
              Featured in the Picton Gazette
            </h3>
            <p className="mb-3 text-sm leading-6 text-[#5f5244]">
              The Gazette covered how County Farm Collective connects fifteen
              local Prince Edward County farms through one weekly online order.
            </p>
            <a
              href="https://www.pictongazette.ca/post/county-farm-collective"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[#2F5D50] hover:underline"
            >
              Read the article →
            </a>

            <div className="mt-5 border-t border-[#e2d8ca] pt-5">
              <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-[#3F3228]">
                As heard on
                <img src="/cfm.svg" alt="County 99.3 FM" className="h-5 w-auto" />
              </h3>
              <p className="mb-3 text-sm leading-6 text-[#5f5244]">
                We joined County 99.3 FM in May 2026 to talk about the collective.
              </p>
              <audio
                controls
                preload="metadata"
                src="/cfm-segment.mp3"
                className="mb-3 h-8 w-full"
              >
                Your browser does not support the audio element.
              </audio>
              <a
                href="https://www.993countyfm.ca/podcast/?source=69473&mp3=podcast.993countyfm.ca:8000/Archive/CountyFM-Archive_2026-05-20_Wed_18.mp3"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[#2F5D50] hover:underline"
              >
                Full show →
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e2d8ca] bg-[#fffdf8] p-6 shadow-[0_8px_24px_rgba(63,50,40,0.06)]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7b69]">
              New Pickup Locations
            </p>
            <h3 className="mb-2 text-base font-semibold text-[#3F3228]">
              Pickup locations across the County!
            </h3>
            <p className="mb-3 text-sm leading-6 text-[#5f5244]">
              Pickup is on{" "}
              <span className="font-medium text-[#3F3228]">Thursdays until 5pm</span>:
            </p>
            <ul className="space-y-2 text-sm leading-6 text-[#5f5244]">
              <li>
                <span className="font-medium text-[#3F3228]">Penny&apos;s Pantry</span>{" "}
                <span className="text-[#8a7b69]">(12pm – 5pm)</span> —{" "}
                <a
                  href="https://maps.google.com/?q=10+Elizabeth+St,+Picton,+ON+K0K+2T0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2F5D50] hover:underline"
                >
                  Picton
                </a>
              </li>
              <li>
                <span className="font-medium text-[#3F3228]">Bloomfield Wellness Club</span>{" "}
                <span className="font-medium text-brand-primary">(currently not available)</span> —{" "}
                <a
                  href="https://maps.google.com/?q=8+Stanley+St+%2315,+Bloomfield,+ON+K0K+1G0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2F5D50] hover:underline"
                >
                  Bloomfield
                </a>
              </li>
              <li>
                <span className="font-medium text-[#3F3228]">County Feasts</span>{" "}
                <span className="text-[#8a7b69]">(12:30pm – 5pm)</span> —{" "}
                <a
                  href="https://maps.google.com/?q=305+Main+St,+Wellington,+ON+K0K+3L0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2F5D50] hover:underline"
                >
                  Wellington
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
