export default function Contact() {
  return (
    <main className="bg-cyan-100 min-h-screen flex justify-center">
      <section className="max-w-3xl w-full px-6 py-16">
        
        <h1 className="text-4xl font-bold text-center uppercase underline mb-6">
          Contact Us
        </h1>

        <p className="text-center mb-10 text-lg bg-cyan-50">
          Have a question, suggestion, or feedback?  
          Feel free to reach out — I’d love to hear from you.
        </p>

        <form className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          
          <div>
            <label className="block font-semibold mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Your message..."
              className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-cyan-800 text-white font-bold px-6 py-2 rounded shadow hover:bg-cyan-700 transition"
          >
            Send Message
          </button>

        </form>

        <p className="text-sm text-center text-gray-600 mt-8">
          This is a learning project. The contact form is currently non-functional.
        </p>

      </section>
    </main>
  );
}
