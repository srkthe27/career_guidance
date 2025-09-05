

// Separate component for the HTML content
const HtmlContent = () => (
  <div className="my-container">
    <h1>Hello World!</h1>
    <p>This is some reusable HTML content.</p>
  </div>
);

const LandingPageKids = () => {
  return (
    <div>
      <HtmlContent />
      {/* Other components or HTML can go here */}
    </div>
  );
};

export default LandingPageKids;
