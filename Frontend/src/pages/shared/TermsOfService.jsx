export function TermsOfService() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-16 text-slate-800">
      <h1 className="mb-6 text-3xl font-bold">Service information</h1>
      <p className="mb-4">TenaLink is a development foundation for patient medical-information access. It is not a clinical service and does not provide diagnosis, treatment, emergency response, or verified connections to participating hospitals.</p>
      <p className="mb-4">Do not use this application to make clinical decisions or enter real patient data. Provider access, consent enforcement, cross-hospital exchange, and hospital isolation are not production-ready.</p>
      <p>Deployment terms must be reviewed and approved by the project operator for the target jurisdiction before the application is offered to users.</p>
    </main>
  );
}
