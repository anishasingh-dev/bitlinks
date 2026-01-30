export default function About() {
  return (
    <main className=" min-h-screen flex justify-center">
      <section className="max-w-4xl w-full px-6 py-16">
        
        <h1 className="bg-cyan-100 text-4xl font-bold text-center mb-6">
          About BitLinks
        </h1>

        <p className="text-lg mb-4 font-semibold">
          BitLinks is a fast, simple, and privacy-focused URL shortener designed
          to make sharing links effortless.
        </p>

        <p className="mb-10 font-semibold">
          Most URL shorteners today require unnecessary logins and track users.
          BitLinks was built to remove that friction and focus on what actually
          matters — shortening links quickly, securely, and without hassle.
        </p>

        <h2 className="bg-cyan-100 text-2xl font-bold mb-4">
          Features
        </h2>

        <ul className="list-disc list-inside mb-10 font-semibold space-y-1">
          <li>No mandatory login</li>
          <li>Clean and minimal UI</li>
          <li>Fast link generation</li>
          <li>Privacy-friendly</li>
          <li>Open-source</li>
        </ul>

        <h2 className="bg-cyan-100 text-2xl font-bold mb-2">
          Tech Stack
        </h2>

        <p className="mb-10 font-semibold">
          Next.js • Tailwind CSS • Node.js
        </p>

        <p className="text-sm text-gray-600 font-semibold">
          This project is part of my learning journey in full-stack web development.
        </p>

      </section>
    </main>
  );
}
