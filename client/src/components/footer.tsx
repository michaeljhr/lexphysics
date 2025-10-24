export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100/50 py-12" data-testid="footer-main">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4" data-testid="footer-brand">
          <h3 className="text-base font-light text-gray-800">LexPhysics</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto font-light leading-relaxed">
            Peer-to-peer physics tutoring for K-12 students
          </p>
          <p className="text-xs text-gray-400 font-light">
            © 2025 LexPhysics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
