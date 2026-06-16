export default function Footer() {
  return (
    <section id="footer">
      <div className="container">
        <div className="row">
          <div className="footer__top--wrapper">
            {[
              [
                "Actions",
                "Summarist Magazine",
                "Cancel Subscription",
                "Help",
                "Contact us",
              ],
              [
                "Useful Links",
                "Pricing",
                "Summarist Business",
                "Gift Cards",
                "Authors & Publishers",
              ],
              ["Company", "About", "Careers", "Partners", "Code of Conduct"],
              [
                "Other",
                "Sitemap",
                "Legal Notice",
                "Terms of Service",
                "Privacy Policies",
              ],
            ].map(([title, ...links]) => (
              <div className="footer__block" key={title}>
                <div className="footer__link--title">{title}</div>
                <div>
                  {links.map((link) => (
                    <div className="footer__link--wrapper" key={link}>
                      <a className="footer__link">{link}</a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="footer__copyright--wrapper">
            <div className="footer__copyright">Copyright © 2023 Summarist.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
