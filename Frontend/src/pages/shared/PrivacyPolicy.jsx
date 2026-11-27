export function PrivacyPolicy() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16 text-slate-800">
      <h1 className="mb-6 text-3xl font-bold">Privacy information</h1>
      <p className="mb-4">TenaLink handles account, profile, and medical-record information entered into this application. Access to patient records is intended to be limited by server-side authorization.</p>
      <p className="mb-4">This development build does not yet provide complete hospital-to-hospital integrations, consent management, or hospital-level data isolation. Do not enter real patient information or use this application for clinical care.</p>
      <p>Before any live deployment, the operator must publish a reviewed privacy notice describing the applicable jurisdiction, lawful basis, data recipients, retention, security controls, and contact details.</p>
    </main>
  );
}
