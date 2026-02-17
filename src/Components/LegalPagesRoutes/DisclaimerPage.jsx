import React from "react";
import Nav from "../Nav";
import Footer from "../Footer";

const DisclaimerPage = () => {
  return (
    <>
      <Nav />
      <div className="h-full w-full p-10">
        <div className="p-5 mt-5 ">
          <h2 className="text-[17px] md:text-4xl font-semibold">
            Lead Tree Group – Disclaimer
          </h2>
          <h4 className="mt-5 text-[18px] ">Last Updated January 01, 2025</h4>

          <div className="w-4xl mt-3">
            <p className="text-[17px]">
              The information provided on Lead Tree Group website(s), landing
              pages, and lead generation forms is for general informational
              purposes only. By accessing or using our Services, you agree to
              the terms of this Disclaimer. <br />
              <h4 className="text-[17px] font-semibold mt-2">
                {" "}
                1. No Financial or Insurance Advices
              </h4>
              Lead Tree Group is not a lender, insurer, broker, or financial
              advisor. We do not provide financial, legal, credit, or insurance
              advice of any kind. All information displayed on our website,
              including content related to personal loans, business loans, auto
              loans, auto insurance, home purchase, home insurance, or other
              financial products, is intended for general guidance only and
              should not be relied upon as professional advice. You are
              encouraged to consult directly with qualified financial advisors,
              lenders, or insurance professionals before making any financial or
              insurance decisions
              <h4 className="text-[17px] font-semibold mt-2">
                {" "}
                2. Lead Generation Role Only
              </h4>
              Lead Tree Group operates solely as a lead generation and marketing
              platform. Our role is limited to collecting user-submitted
              information and sharing it with third-party lenders, insurers,
              brokers, or service providers.
              <ul className=" text-[16px] ml-1">
                {" "}
                We do not:
                <li>(A) Approve or reject applications</li>
                <li>(B) Determine interest rates, premiums, or eligibility</li>
                <li>(C) Issue loans or insurance policies</li>
                <li>(D) Guarantee offers or outcomes.</li>
                <li>(E) 
                  All decisions are made exclusively by third-party providers
                  based on their own criteria..
                </li>
              </ul>
              <h4 className="text-[17px] font-semibold mt-2">
                3. No Guarantee of Results
              </h4>
              Lead Tree Group makes no representations or warranties regarding:
              Approval of loans or insurance policies, Accuracy, completeness,
              or reliability of information, Number or quality of offers
              received, Interest rates, premiums, fees, or terms, Results may
              vary depending on individual circumstances, credit profile, and
              third-party provider policies.
              <h4 className="text-[17px] font-semibold mt-2">
                4. Third-Party Content and Links
              </h4>
              Our website may contain links to third-party websites or services.
              These links are provided for convenience only. Lead Tree Group
              does not control, endorse, or assume responsibility for:
              <ul className=" text-[16px] ml-1">
                <li>(A) Content on third-party websites</li>
                <li>(B) Their terms, privacy policies, or practices</li>
                <li>(C) Products or services offered by third parties</li>
                <li>(D)
                  Your interaction with third-party websites is at your own
                  risk..
                </li>
              </ul>
              <h4 className="text-[17px] font-semibold mt-2">
                5. Accuracy of Information
              </h4>
              While we strive to keep information up to date, Lead Tree Group
              makes no guarantees that the content on this website is accurate,
              complete, or current. We reserve the right to modify, update, or
              remove content at any time without prior notice.
              <h4 className="text-[17px] font-semibold mt-2">
                6. Limitation of Liability
              </h4>
              To the maximum extent permitted by law, Lead Tree Group shall not
              be liable for any: Direct or indirect losses, Financial or
              credit-related damages, Loss of data, profits, or business
              opportunities, Actions taken based on information obtained from
              our website This includes losses arising from interactions with
              third-party lenders, insurers, or service providers.
              <h4 className="text-[17px] font-semibold mt-2">
                7. User Responsibility
              </h4>
              By using our Services, you acknowledge that: You are responsible
              for verifying all information, You understand the risks associated
              with financial and insurance products ,You accept full
              responsibility for decisions made based on third-party offers
              <h4 className="text-[17px] font-semibold mt-2">
                8. Changes to This Disclaimer
              </h4>
              We reserve the right to update or modify this Disclaimer at any
              time without notice. Continued use of our Services constitutes
              acceptance of any changes.
              <h4 className="text-[17px] font-semibold mt-2">
                9. Contact Information
              </h4>
              If you have any questions regarding this Disclaimer, please
              contact us:
              <br />
              Email: info@leadtree.com
              <br />
              Phone:012-345-6789
              <br />
              Address: Gurugram, Haryana
            </p>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default DisclaimerPage;
