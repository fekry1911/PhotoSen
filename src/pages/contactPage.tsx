export default function contactPage() {
  return (
    <div
      className="contact-page bg-black text-light py-5"
      style={{ minHeight: "100vh" }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold">Contact Us</h1>
          <p className="text-light">
            We’d love to hear from you. Reach out to us anytime!
          </p>
        </div>

        <div className="row">
          <div className="col-md-6">
            <form className="p-4 bg-black text-light rounded shadow border">
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows={5}
                  placeholder="Write your message..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-black w-100 fw-bold text-uppercase border text-light "
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="col-md-6 d-flex align-items-center">
            <div className="ps-md-5 mt-4 mt-md-0">
              <h2 className="fw-bold">Get in Touch</h2>
              <p className="text-light">
                Have questions or need support? Our team is ready to help you
                anytime.
              </p>

              <ul className="list-unstyled">
                <li className="mb-3">
                  📍 <strong>Address:</strong> 123 Main Street, Cairo, Egypt
                </li>
                <li className="mb-3">
                  📞 <strong>Phone:</strong> +20 100 123 4567
                </li>
                <li className="mb-3">
                  📧 <strong>Email:</strong> info@company.com
                </li>
              </ul>

              <div className="d-flex gap-3">
                <a href="#" className="btn btn-outline-light btn-sm">
                  🌐 Facebook
                </a>
                <a href="#" className="btn btn-outline-light btn-sm">
                  🐦 Twitter
                </a>
                <a href="#" className="btn btn-outline-light btn-sm">
                  📸 Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
