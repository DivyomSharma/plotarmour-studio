import { StudioPage } from "@/components/site/StudioPage";
import { SALES_EMAIL } from "@/content/contact";
export default function Privacy() {
  return <StudioPage title="Privacy notice · PlotArmour" description="How to contact PlotArmour about information submitted through this site." path="/privacy">
    <section className="container-read py-14 md:py-20">
      <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold text-ink">Privacy notice</h1>
      <div className="mt-6 space-y-6 text-base leading-relaxed text-subtle">
        <p>When you submit a business enquiry, on this site or on keystone.plotarmour.in, we ask for contact details, your organisation and a description of your requirements to review and respond. Please do not include passwords, financial records, customer data or confidential documents in the initial enquiry.</p>
        <p>Newsletter subscription is separate and optional. Recruitment applications have a separate submission path and purpose. Links to external websites and services have their own privacy notices.</p>
        <p>To ask about, correct or request removal of information you have submitted, or to stop receiving updates, email <a className="text-ink underline underline-offset-4" href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a>.</p>
        <p>Project-specific data handling, access, retention and security arrangements should be agreed in writing before any exchange of confidential business information.</p>
      </div>
    </section>
  </StudioPage>;
}
