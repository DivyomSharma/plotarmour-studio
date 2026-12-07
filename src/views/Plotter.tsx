import { Link, useLocation } from "react-router-dom";
import { StudioPage } from "@/components/site/StudioPage";
import { SALES_EMAIL } from "@/content/contact";

const routes = {
  "/plotter": { label: "Overview", heading: "Plotter by PlotArmour Studio", description: "Map how your business works and turn a guided ChatGPT conversation into a brief you can review and share." },
  "/plotter/support": { label: "Support", heading: "Plotter support", description: "Get help using Plotter, correcting a brief, or sharing requirements with PlotArmour Studio." },
  "/plotter/privacy": { label: "Privacy policy", heading: "Plotter privacy policy", description: "How Plotter handles discovery in ChatGPT and what PlotArmour receives only when you choose to share it." },
  "/plotter/terms": { label: "Terms of service", heading: "Plotter terms of service", description: "Terms for using Plotter's AI-assisted business discovery and its draft requirements and reference materials." },
} as const;
const mail = (subject: string) => `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}`;
const inline = "font-medium text-ink underline underline-offset-4";
const link = "rounded-md border border-[var(--hairline)] px-3 py-2 text-sm hover:text-ink";
const Heading = ({ children }: { children: string }) => <h2 className="font-display text-xl font-semibold text-ink">{children}</h2>;

export default function Plotter() {
  const path = useLocation().pathname.replace(/\/+$/, "") as keyof typeof routes;
  const page = routes[path];
  if (!page) return null;

  return (
    <StudioPage title={path === "/plotter" ? page.heading : `${page.heading} · PlotArmour`} description={page.description} path={path}
      breadcrumb={[{ label: "Home", href: "/" }, { label: "Plotter", href: "/plotter" }, ...(path === "/plotter" ? [] : [{ label: page.label, href: path }])]}>
      <section className="container-wide pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="max-w-3xl">
          <p className="mono-label">PlotArmour Studio / Plotter</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,6vw,3.8rem)] font-semibold leading-[1.06] tracking-[-0.04em]">{page.heading}</h1>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-subtle">{page.description}</p>
          <nav className="mt-7 flex flex-wrap gap-2 text-subtle" aria-label="Plotter pages">
            {Object.entries(routes).map(([href, item]) => (
              <Link key={href} to={href} className={`${link} ${path === href ? "bg-surface-1 text-ink" : ""}`} aria-current={path === href ? "page" : undefined}>{item.label}</Link>
            ))}
          </nav>
          <article className="mt-9 space-y-8 border-t border-[var(--hairline)] pt-8 text-base leading-relaxed text-subtle [&_section]:space-y-2">
            {path === "/plotter" && <>
              <section><Heading>Start with how work gets done</Heading><p>Plotter is a ChatGPT plugin from PlotArmour Studio. It asks questions in English, Hindi or Hinglish, maps the steps your team actually follows, and flags missing details instead of guessing.</p></section>
              <section><Heading>Leave with a brief you can use</Heading><p>Review the draft for your software, website, merchandise or partnership project. Correct it in the chat, then choose whether to share the finished brief with PlotArmour. Plotter never submits it for you.</p></section>
              <section><Heading>Plan a project with us</Heading><p><a className={inline} href={mail("Plotter discovery enquiry")}>Email PlotArmour Studio</a> or read the <Link className={inline} to="/plotter/support">Plotter support guide</Link>.</p></section>
            </>}
            {path === "/plotter/support" && <>
              <section><Heading>Get help from PlotArmour Studio</Heading><p>Email us at <a className={inline} href={mail("Plotter support")}>{SALES_EMAIL}</a> with what you tried and where you got stuck. For an alternative, use the <Link className={inline} to="/contact">PlotArmour contact page</Link>. Do not attach passwords or unredacted customer records.</p></section>
              <section><Heading>Correct or share a brief</Heading><p>Tell Plotter which answer is wrong and ask it to revise the brief. Before you share it, review it for accuracy and remove sensitive details. Send only the version you choose; nothing is sent automatically.</p></section>
              <section><Heading>ChatGPT account or billing issues</Heading><p>Use <a className={inline} href="https://help.openai.com/">OpenAI Help</a> for platform, account, access or billing questions. For questions about the Plotter workflow, contact PlotArmour Studio.</p></section>
            </>}
            {path === "/plotter/privacy" && <>
              <section><Heading>Scope</Heading><p>This policy covers Plotter by PlotArmour Studio and information you choose to send PlotArmour about Plotter. It does not replace the privacy terms that apply to your ChatGPT account.</p></section>
              <section><Heading>What stays in ChatGPT</Heading><p>Discovery conversations, uploaded material and generated drafts are processed in ChatGPT under the applicable <a className={inline} href="https://openai.com/policies/privacy-policy/">OpenAI privacy policy</a>, account terms and settings. This version of Plotter has no independent database or submission backend and does not automatically send your chat, files or brief to PlotArmour.</p></section>
              <section><Heading>What you choose to share</Heading><p>If you email PlotArmour or use its contact page, you may share your contact details, message and any brief or attachments you choose to include. PlotArmour uses information you send to respond, clarify requirements and discuss or scope a potential engagement. Your message is handled through the communication channel you choose; it is not an automatic Plotter submission.</p></section>
              <section><Heading>Minimise what you share</Heading><p>Use sample or redacted records where possible. Do not send passwords, payment details or personal information that is not needed or that you are not authorised to share.</p></section>
              <section><Heading>Questions and requests</Heading><p>For access, correction or deletion requests about information you sent directly to PlotArmour, email <a className={inline} href={mail("Plotter privacy request")}>{SALES_EMAIL}</a>. For information held in ChatGPT, use the privacy controls or contact channels for your OpenAI account.</p></section>
            </>}
            {path === "/plotter/terms" && <>
              <section><Heading>Discovery, not a commitment</Heading><p>Plotter provides AI-assisted business requirements discovery. Its outputs, including workflows, requirements and reference images, are drafts or illustrations until reviewed. They are not final specifications, quotes, deadlines or guarantees.</p></section>
              <section><Heading>Review before using or sharing</Heading><p>Check the output against your actual business process before relying on it. Share only information you are authorised to use and do not include credentials or unnecessary personal data. You choose what to send PlotArmour; Plotter does not send it for you.</p></section>
              <section><Heading>Separate commercial agreement</Heading><p>Using Plotter or sharing a brief does not place an order or create a paid engagement. Scope, fees, timing, deliverables and other project terms require a separate agreement with PlotArmour.</p></section>
              <section><Heading>Platform terms and help</Heading><p>Your use of ChatGPT is also subject to the applicable <a className={inline} href="https://openai.com/policies/terms-of-use/">OpenAI terms</a>. See the <Link className={inline} to="/plotter/privacy">Plotter privacy policy</Link> or <Link className={inline} to="/plotter/support">contact Plotter support</Link> with questions.</p></section>
            </>}
          </article>
        </div>
      </section>
    </StudioPage>
  );
}
