import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

export default function Contact() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen">
      {/* Page Header */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 bg-clip-text text-transparent mb-4">
          Get in Touch
        </h1>
        <p className="text-gray-700 text-lg max-w-2xl mx-auto">
          Have questions or suggestions? We’re here to help! Fill out the form or reach us directly.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 py-12">
      {/* Left - Contact Info */}
<div className="w-full max-w-4xl mx-auto backdrop-blur-lg bg-white/80 shadow-2xl rounded-3xl p-12 border border-gray-200">
  <h2 className="text-4xl font-bold mb-8 text-gray-800 text-center">
    Contact Information
  </h2>

  <p className="text-center text-gray-600 text-lg max-w-2xl mx-auto mb-10">
    Have questions about our products, your orders, or collaborations?  
    Our support team is here to help you with anything you need.
  </p>

  <div className="space-y-8">
    <p className="flex items-center gap-6 text-gray-700 text-lg">
      <FiMapPin className="text-indigo-600 text-3xl" />
      <span>
        <strong>Address:</strong> 123 Fashion Street, New Delhi, India
      </span>
    </p>

    <p className="flex items-center gap-6 text-gray-700 text-lg">
      <FiMail className="text-pink-500 text-3xl" />
      <span>
        <strong>Email:</strong> support@thefashion.com
      </span>
    </p>

    <p className="flex items-center gap-6 text-gray-700 text-lg">
      <FiPhone className="text-purple-600 text-3xl" />
      <span>
        <strong>Phone:</strong> +91 98765 43210
      </span>
    </p>
  </div>

  <p className="mt-10 text-gray-500 text-center text-base">
     We typically respond within <strong>24 hours</strong> on business days.  
    For urgent inquiries, feel free to call us directly.
  </p>

  {/* CTA Buttons */}
  <div className="flex justify-center gap-6 mt-8">
    <a
      href="tel:+919876543210"
      className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-indigo-500 transition font-semibold shadow-md"
    >
       Call Us
    </a>
    <a
      href="mailto:support@thefashion.com"
      className="px-6 py-3 bg-blue-900 text-white rounded-full hover:bg-gray-600 transition font-semibold shadow-md"
    >
       Send Email
    </a>
  </div>
</div>



        {/* Right - Contact Form */}
        <div className="backdrop-blur-lg bg-white/80 shadow-xl rounded-3xl p-10 border border-gray-200">
          <h2 className="text-3xl font-semibold mb-6 text-gray-800">
            Send a Message
          </h2>
          <form className="space-y-6">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition hover:shadow-md"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 transition hover:shadow-md"
                required
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:shadow-md"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-900 via-blue-900 to-blue-900 text-white font-semibold py-3 px-6 rounded-lg w-full transform hover:scale-105 transition-all shadow-lg"
            >
               Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Google Map */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.771342512481!2d77.208983!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd38f7f05adf%3A0x7b90bb5f9b1f0c0!2sConnaught%20Place!5e0!3m2!1sen!2sin!4v1709650000000!5m2!1sen!2sin"
          className="w-full h-96 rounded-3xl shadow-2xl"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}
