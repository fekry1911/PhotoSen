export default function aboutPage() {
  return (
    <div
      className="about-page bg-black text-white py-5"
      style={{ minHeight: "100vh" }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold">About Us</h1>
          <p className="text-light">
            We craft amazing experiences for our clients.
          </p>
        </div>

        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="fw-bold">Who We Are</h2>
            <p>
              We are a creative digital agency focused on delivering top-notch
              solutions in design, technology, and strategy. Our team of
              professionals brings innovation and passion to every project.
            </p>
            <h2 className="fw-bold mt-4">Our Mission</h2>
            <p>
              To empower businesses with modern tools, creative ideas, and
              cutting-edge technologies that help them grow and succeed.
            </p>
          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://picsum.photos/500/300"
              alt="About Us"
              className="img-fluid rounded shadow-lg"
            />
          </div>
        </div>

        <div className="mt-5">
          <h2 className="fw-bold text-center mb-4">Meet Our Team</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <img
                src="https://picsum.photos/150"
                alt="Team Member"
                className="rounded-circle mb-3 shadow"
              />
              <h5>John Doe</h5>
              <p className="text-light">CEO & Founder</p>
            </div>
            <div className="col-md-4 mb-4">
              <img
                src="https://picsum.photos/151"
                alt="Team Member"
                className="rounded-circle mb-3 shadow"
              />
              <h5>Jane Smith</h5>
              <p className="text-light">Lead Designer</p>
            </div>
            <div className="col-md-4 mb-4">
              <img
                src="https://picsum.photos/152"
                alt="Team Member"
                className="rounded-circle mb-3 shadow"
              />
              <h5>Mike Johnson</h5>
              <p className="text-light">Developer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
