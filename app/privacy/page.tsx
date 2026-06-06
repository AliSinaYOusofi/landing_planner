export const metadata = { title: "Privacy Policy – Plotted" };

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <div className="policy-page__container">
        <h1>Privacy Policy</h1>
        <p className="policy-page__date">Last updated: June 2025</p>

        <section>
          <h2>1. Information We Collect</h2>
          <p>
            Plotted is designed to keep your data on your device. We do not collect personal
            information unless you explicitly provide it (e.g., when contacting support).
          </p>
        </section>

        <section>
          <h2>2. How We Use Information</h2>
          <p>
            Any information you provide is used solely to respond to your request or improve
            the app experience. We do not sell or share your data with third parties.
          </p>
        </section>

        <section>
          <h2>3. Data Storage</h2>
          <p>
            All task and scheduling data you create in Plotted is stored locally on your
            device. We do not have access to this data.
          </p>
        </section>

        <section>
          <h2>4. Analytics</h2>
          <p>
            We may collect anonymous, aggregate analytics (such as crash reports via Apple's
            standard frameworks) to improve stability. This data cannot be used to identify you.
          </p>
        </section>

        <section>
          <h2>5. Children's Privacy</h2>
          <p>
            Plotted is not directed at children under 13. We do not knowingly collect
            information from children under 13.
          </p>
        </section>

        <section>
          <h2>6. Contact</h2>
          <p>
            Questions about this policy? Email us at{" "}
            <a href="mailto:senayousofiali@gmail.com">senayousofiali@gmail.com</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
