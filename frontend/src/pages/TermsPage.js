import { Navigation, Footer, AnimatedSection } from "../App";
import SEO from "../components/SEO";

// ============================================
// TERMS AND CONDITIONS PAGE
// ============================================
const TermsPage = () => {
  return (
    <div className="bg-dark-500 min-h-screen">
      <SEO 
        title="Terms and Conditions | The Good Lead"
        description="General Terms and Conditions of Services for The Good Lead LLC - Digital Agency in Westchester County NY."
        url="/terms"
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container-premium relative z-10">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              General Terms and Conditions of Services
            </h1>
            <p className="text-xl text-white/60">
              The Good Lead LLC
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 pb-24">
        <div className="container-premium">
          <div className="max-w-4xl mx-auto">
            <div className="premium-card p-8 md:p-12 rounded-2xl">
              
              {/* Company Info */}
              <div className="mb-12 text-white/70 space-y-1">
                <p><strong className="text-white">The Good Lead LLC</strong></p>
                <p>647 Wilmot Rd</p>
                <p>Scarsdale, NY 10583</p>
                <p>United States</p>
                <p>Website: <a href="https://thegoodlead.us" className="text-gold-500 hover:underline">https://thegoodlead.us</a></p>
                <p>Phone: <a href="tel:+19142180747" className="text-gold-500 hover:underline">(914) 218-0747</a></p>
              </div>

              {/* Section 1 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  1. GENERAL PROJECT CONDITIONS
                </h2>
                
                <div className="space-y-6 text-white/70">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.1 Estimates and Understanding of Requirements</h3>
                    <p>All estimates and proposals are based on The Good Lead LLC's understanding of the Client's requirements and on the information provided at the time of quotation. Any change to the project scope, features, functionality, design, or content—whether minor or major—may result in additional costs.</p>
                    <p className="mt-2">It is the Client's responsibility to clearly define all needs and expectations before the start of the project.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.2 Acceptance of Proposals</h3>
                    <p>Acceptance of a proposal may be made by any of the following methods:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Payment of a deposit or invoice</li>
                      <li>Written confirmation by email</li>
                      <li>Verbal confirmation</li>
                      <li>Commencement of work</li>
                    </ul>
                    <p className="mt-2">Any of these actions constitutes full acceptance of these Terms and Conditions.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.3 Client Responsibility</h3>
                    <p>The Client is solely responsible for ensuring that all project requirements are clearly communicated and included in the proposal. If instructions are incomplete, unclear, or not provided in a timely manner, The Good Lead LLC will proceed based on its best understanding. Any revisions resulting from insufficient information will be billed as additional work.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.4 Complex or Specialized Tasks</h3>
                    <p>Any special technical requirements, integrations, or custom features must be specified in advance. Work outside the original scope will be quoted and billed separately.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.5 Deadlines and Revisions</h3>
                    <p>The Good Lead LLC will make reasonable efforts to meet agreed deadlines. However, delays may occur due to:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Client-requested changes</li>
                      <li>Late feedback or approvals</li>
                      <li>Missing content</li>
                      <li>Third-party dependencies</li>
                    </ul>
                    <p className="mt-2">Any delay caused by the Client may result in additional project management fees.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.6 Bugs and Fixes</h3>
                    <p>Bugs or technical issues reported during development or immediately after launch will be corrected at no additional cost.</p>
                    <p className="mt-2">However, any changes, redesigns, or feature modifications requested after validation or delivery will be billed separately.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.7 Content Delivery</h3>
                    <p>All required content (text, images, credentials, media, etc.) must be provided within two (2) weeks of project initiation unless otherwise agreed. Failure to provide materials on time may delay the project and result in additional fees.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.8 Testing and Compatibility</h3>
                    <p>Websites and applications are tested on modern browsers (Chrome, Firefox, Safari, Edge) and standard mobile devices. Testing on additional platforms, legacy systems, or specific environments must be requested in advance and may incur additional charges.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.9 Hosting and Technical Support</h3>
                    <p>If the Client chooses hosting not managed by The Good Lead LLC, any server-related troubleshooting or technical support will be billed at standard hourly rates. Hosting fees are not included unless explicitly stated in the proposal.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.10 Source Code and Intellectual Property</h3>
                    <p>All source code, frameworks, tools, and materials developed by The Good Lead LLC remain the property of The Good Lead LLC until full payment has been received.</p>
                    <p className="mt-2">After full payment, the Client receives a non-exclusive license to use the delivered product for their internal business purposes.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">1.11 Third-Party Components</h3>
                    <p>The Good Lead LLC is not responsible for issues caused by third-party software, plugins, APIs, hosting providers, or external services. The Client is responsible for maintaining and updating any third-party tools used.</p>
                  </div>
                </div>
              </section>

              {/* Section 2 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  2. DIGITAL MARKETING, SEO & ADVERTISING SERVICES
                </h2>
                
                <div className="space-y-6 text-white/70">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">2.1 No Guarantee of Results</h3>
                    <p>All digital marketing, SEO (Search Engine Optimization), SEA (Search Engine Advertising), social media management, and related services are provided on a "best efforts" basis only.</p>
                    <p className="mt-2">The Client acknowledges and agrees that:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>The Good Lead LLC makes no guarantee of rankings, traffic increases, sales, leads, or revenue.</li>
                      <li>Search engine algorithms and advertising platforms are controlled by third parties and may change at any time.</li>
                      <li>Performance depends on numerous external factors beyond our control.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">2.2 SEO Services</h3>
                    <p>SEO services aim to improve visibility, not to guarantee placement.</p>
                    <p className="mt-2">The Good Lead LLC does not and cannot guarantee:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Specific rankings</li>
                      <li>First-page placement</li>
                      <li>Traffic volumes</li>
                      <li>Business growth</li>
                    </ul>
                    <p className="mt-2">All SEO services are provided as professional recommendations and optimizations only.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">2.3 Advertising Services (SEA / PPC)</h3>
                    <p>For Google Ads, Meta Ads, or any paid advertising:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Ad budgets are paid directly by the Client to the advertising platform.</li>
                      <li>The Good Lead LLC is not responsible for advertising spend or campaign results.</li>
                      <li>No minimum ROI, conversion rate, or sales level is guaranteed.</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">2.4 Marketing Performance Disclaimer</h3>
                    <p>The Client agrees that The Good Lead LLC cannot be held liable for:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Lack of sales</li>
                      <li>Poor conversion rates</li>
                      <li>Market conditions</li>
                      <li>Consumer behavior</li>
                      <li>Competition</li>
                      <li>Platform changes</li>
                    </ul>
                    <p className="mt-2">All marketing services are advisory and operational in nature, with no promise of commercial success.</p>
                  </div>
                </div>
              </section>

              {/* Section 3 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  3. MAINTENANCE AND SUPPORT PLANS
                </h2>
                
                <div className="space-y-6 text-white/70">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">3.1 Minimum Duration</h3>
                    <p>All maintenance plans are contracted for a minimum period of 12 months.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">3.2 Billing and Payment</h3>
                    <p>Maintenance plans are billed annually and paid monthly by automatic payment on the 1st of each month. No other payment method is accepted.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">3.3 Scope of Maintenance</h3>
                    <p>Maintenance plans cover:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Software updates</li>
                      <li>Security patches</li>
                      <li>Backups</li>
                      <li>Minor content updates</li>
                    </ul>
                    <p className="mt-2">They do not include major redesigns, new features, or strategic services.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">3.4 Overtime</h3>
                    <p>Additional work beyond the plan is billed at $77 per hour.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">3.5 Termination</h3>
                    <p>Cancellation requires a written notice at least one (1) month before renewal. Early termination requires payment of the remaining contract balance.</p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  4. PAYMENT TERMS
                </h2>
                
                <div className="space-y-6 text-white/70">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">4.1 Currency</h3>
                    <p>All prices are in U.S. Dollars (USD).</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">4.2 Payment Methods</h3>
                    <p>Accepted payment methods:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Wire transfer</li>
                      <li>Debit card</li>
                      <li>Credit card</li>
                    </ul>
                    <p className="mt-2">No checks or other payment methods are accepted.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">4.3 Payment Schedule</h3>
                    <p>Payments are due as specified in the proposal or invoice.</p>
                    <p className="mt-2">Final payment must be received before any website, application, domain, or service is transferred to the Client.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">4.4 Acceptance of Work</h3>
                    <p>There is no formal acceptance document.</p>
                    <p className="mt-2">Full payment of the balance constitutes full acceptance of the project and all deliverables.</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">4.5 Late Payments</h3>
                    <p>Late payments may incur:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>10% late fee</li>
                      <li>$25 administrative fee per incident</li>
                      <li>Suspension of services</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Section 5 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  5. OWNERSHIP AND TRANSFER
                </h2>
                
                <div className="space-y-6 text-white/70">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">5.1 Transfer of Ownership</h3>
                    <p>Ownership of websites, applications, domains, and related assets is transferred to the Client only after full payment of all invoices.</p>
                    <p className="mt-2">Until then, all materials remain the property of The Good Lead LLC.</p>
                  </div>
                </div>
              </section>

              {/* Section 6 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  6. LIABILITY LIMITATIONS
                </h2>
                
                <div className="space-y-6 text-white/70">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">6.1 No Warranty</h3>
                    <p>All services are provided "as is." The Good Lead LLC makes no warranties regarding:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Business results</li>
                      <li>Sales performance</li>
                      <li>Data integrity</li>
                      <li>Uptime</li>
                      <li>Security</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">6.2 Limitation of Liability</h3>
                    <p>Under no circumstances shall The Good Lead LLC be liable for:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                      <li>Loss of revenue</li>
                      <li>Loss of profits</li>
                      <li>Business interruption</li>
                      <li>Reputational damage</li>
                      <li>Indirect or consequential damages</li>
                    </ul>
                    <p className="mt-2">The maximum liability of The Good Lead LLC is strictly limited to the amount paid by the Client for the specific service in question.</p>
                  </div>
                </div>
              </section>

              {/* Section 7 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  7. DISPUTES AND GOVERNING LAW
                </h2>
                
                <div className="text-white/70">
                  <p>These Terms and Conditions are governed by the laws of the State of New York, United States.</p>
                  <p className="mt-2">Any dispute shall be resolved exclusively in courts located in New York State.</p>
                </div>
              </section>

              {/* Section 8 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  8. FORCE MAJEURE
                </h2>
                
                <div className="text-white/70">
                  <p>The Good Lead LLC shall not be liable for failure to perform due to causes beyond reasonable control, including natural disasters, technical failures, platform changes, governmental actions, or internet disruptions.</p>
                </div>
              </section>

              {/* Section 9 */}
              <section className="mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  9. TERMINATION
                </h2>
                
                <div className="text-white/70">
                  <p>The Good Lead LLC reserves the right to terminate any service at any time if the Client:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                    <li>Fails to pay invoices</li>
                    <li>Engages in abusive behavior</li>
                    <li>Violates these Terms</li>
                  </ul>
                </div>
              </section>

              {/* Section 10 */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-white/10">
                  10. ENTIRE AGREEMENT
                </h2>
                
                <div className="text-white/70">
                  <p>These Terms and Conditions, together with any signed proposal or invoice, constitute the entire agreement between the Client and The Good Lead LLC.</p>
                  <p className="mt-4 text-white font-semibold">By making any payment to The Good Lead LLC, the Client confirms full acceptance of these Terms and Conditions.</p>
                </div>
              </section>

            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default TermsPage;
