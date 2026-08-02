import { EditorialPage } from "@/components/content/EditorialPage";

export default function VentureBuilding() {
  return (
    <EditorialPage
      title="Venture building · PlotArmour Studio"
      description="The seven-stage venture-building method, engagement paths, and what an early conversation with PlotArmour Studio commits to."
      path="/venture-building"
      breadcrumbLabel="Venture building"
      kicker="How we build"
      heading="From evidence to a company, one repeatable path."
      intro="A structured method for building operating companies with founders, operating partners, and enterprise leaders. Every stage has a question it answers, an accountable owner, and a decision gate."
      cta={{ label: "Start a conversation", href: "/contact" }}
      sections={[
        {
          title: "The seven stages",
          columns: 3,
          items: [
            { title: "Research", body: "Is there a real, evidenced problem worth solving?", meta: "01" },
            { title: "Strategy", body: "What is the thesis, and where does this win?", meta: "02" },
            { title: "Design", body: "What is the smallest system that proves the thesis?", meta: "03" },
            { title: "Engineering", body: "Can we build it reliably and operate it?", meta: "04" },
            { title: "Validation", body: "Does it work in the real world for real users?", meta: "05" },
            { title: "Launch", body: "Is it ready for people to depend on?", meta: "06" },
            { title: "Scale", body: "How does it compound into a durable company?", meta: "07" },
          ],
        },
        {
          title: "Responsibilities",
          columns: 2,
          items: [
            { title: "The Studio brings", body: "Research, design, engineering, operating systems, and the discipline to move a thesis to a live company." },
            { title: "The partner brings", body: "Domain access, decision rights on their side, and a real operational problem worth solving." },
          ],
        },
        {
          title: "What an early conversation commits to",
          body: "An early conversation is a mutual exploration. It does not commit either party to funding, ownership terms, exclusivity, or a timeline. Intellectual property, confidentiality, and ownership are agreed explicitly before any build begins — never assumed.",
        },
      ]}
    />
  );
}
