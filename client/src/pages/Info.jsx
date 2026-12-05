import { Link } from 'react-router-dom';

const CONTACT_EMAIL = 'lostandfound@yourcollege.edu'; // change me

function Page({ title, children }) {
  return (
    <div className="container page narrow">
      <h1 className="serif-lg">{title}</h1>
      <div className="card prose">{children}</div>
    </div>
  );
}

export const Contact = () => (
  <Page title="Contact">
    <p>Have a question, found a bug, or want to help run Lost &amp; Found on campus? Write to us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    <p>If you’ve found something valuable such as an ID card, wallet or phone, you can also hand it over to the nearest security desk and report it here so the owner can find it.</p>
  </Page>
);

export const FAQs = () => (
  <Page title="FAQs">
    <h3>How do I report a lost item?</h3>
    <p>Log in, open “Report Lost”, fill in the details and submit. Adding a photo is optional but helps.</p>
    <h3>How do I claim something I lost?</h3>
    <p>Find it under “Browse Items”, open it and send a claim request. Once the reporter approves, their contact details appear on the item page and in “My Claims”.</p>
    <h3>Who can see my phone number?</h3>
    <p>Only people whose request you have approved. It’s never shown publicly.</p>
    <h3>What happens after I get my item back?</h3>
    <p>Open the report from “My Claims → My Reports” and click “Mark as recovered”. It will be removed from Browse.</p>
  </Page>
);

export const Privacy = () => (
  <Page title="Privacy Policy">
    <p>We store your name, email, phone number and branch so that people can reach you about items you reported or claimed.</p>
    <p>Your contact details are shared only with a user after you approve their request (or after the reporter approves yours). Photos you upload are visible to everyone browsing items.</p>
    <p>You can delete any report you created at any time from its details page.</p>
  </Page>
);

export const NotFound = () => (
  <div className="container page narrow">
    <div className="empty-state">
      <h3>Page not found</h3>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn btn-dark btn-sm">Go home</Link>
    </div>
  </div>
);
