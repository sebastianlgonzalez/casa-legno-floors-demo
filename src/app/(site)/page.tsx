import GridNav from '@/src/components/homepage/GridNav';
import Card from '@/src/components/homepage/Card';
import Hero from '@/src/components/homepage/Hero';

const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#e0f2fe"/><path d="M0 150 L50 130 L90 140 L140 90 L190 100 L240 50 L300 30 L300 200 L0 200Z" fill="#bae6fd"/><path d="M0 150 L50 130 L90 140 L140 90 L190 100 L240 50 L300 30" fill="none" stroke="#0369a1" stroke-width="3"/></svg>`
  );

export default async function Home() {
  return (
    <main>
      <Hero />
      <section className="py-8">
        <GridNav>
          <Card
            title="About"
            description="Who we are, how we trade, and the principles behind every position we take."
            url="/about"
            image={placeholder}
            imageAlt="Rising line chart"
          />
          <Card
            title="Products"
            description="Managed accounts and market access built for traders who want clear terms and fast execution."
            url="/products"
          />
          <Card
            title="Trading Program"
            description="A structured path from evaluation to a funded account, with defined risk rules at every stage."
            url="/trading-program"
          />
          <Card
            title="Contacts"
            description="Questions about accounts or the program? Reach the team and get a reply within one business day."
            url="/contacts"
          />
        </GridNav>
      </section>

    </main>
  );
}