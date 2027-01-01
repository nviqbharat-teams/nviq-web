// Internal preview of the site theme (the home look). noindex, not in the sitemap, not linked.
// Every block below is a component from src/components/theme, used by the real pages.
import type { Metadata } from "next";
import QuickLeadForm from "@/components/quick-lead-form";
import { BtnLink, Callout, ChipLinks, Faq, FactStrip, FinalCta, NumList, PageHero, Rows, Sec, SitePage, Steps, TableWrap, TextLink } from "@/components/theme";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

export default function DesignSystem() {
  return (
    <SitePage>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Design system" }]}
        label="Page hero"
        title="AIS 140 VLTD fitted at your yard"
        intro="Navy hero with the enquiry form beside the text. The light version is for service-desk pages."
        points={["Fitted where your vehicle is", "Tagged on Vahan"]}
        actions={<BtnLink href="#form">Get price</BtnLink>}
      >
        <QuickLeadForm topic="Design system preview" source="design_system" />
      </PageHero>
      <PageHero tone="light" label="Light hero" title="RTO work, one desk" intro="Pale-blue hero for RTO pages." />
      <FactStrip
        label="Facts"
        facts={[
          { head: "Approved vendor", text: "On the Rajasthan VLTS portal" },
          { head: "Doorstep fitment", text: "We fit where your vehicle is" },
          { head: "1 year", text: "SIM and data included" },
          { head: "Mon-Sat", text: "9 am to 7 pm" },
        ]}
      />
      <Sec label="Section" title="Rows and links" sub="Heading, short text, optional link.">
        <Rows items={[{ title: "Fitness certificate", text: "Documents and the VLTD check.", href: "/rto-services/fitness-certificate" }, { title: "Goods permit", text: "State and national permit.", href: "/rto-services/goods-permit" }]} />
        <ChipLinks items={[{ href: "/vltd/rajasthan", name: "Rajasthan" }, { href: "/vltd/gujarat", name: "Gujarat", current: true }]} />
        <p className="hm-body">
          A <TextLink href="/vltd">text link</TextLink> inside a paragraph.
        </p>
      </Sec>
      <Sec tone="dark" label="Numbered list" title="One price. Four things.">
        <NumList dark items={[{ title: "Hardware", text: "Device and panic button." }, { title: "1-year SIM and data", text: "Already inside the price." }]} />
      </Sec>
      <Sec tone="surface" label="Steps" title="Three steps">
        <Steps items={[{ title: "Share your number", when: "1 minute" }, { title: "We fit it", when: "30-45 min" }, { title: "Activated on Vahan", when: "After fitting" }]} />
        <Callout title="Callout">Short note that needs to stand out.</Callout>
        <TableWrap>
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Rajasthan</td>
                <td>Required</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>
      </Sec>
      <Sec label="FAQ" title="Questions people ask">
        <Faq items={[{ q: "Is a VLTD compulsory?", a: "Depends on the vehicle and the state." }]} />
      </Sec>
      <FinalCta title="One yearly price." text="Tell us your vehicle count.">
        <BtnLink href="#form">Get my price</BtnLink>
      </FinalCta>
    </SitePage>
  );
}
