export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass mt-20 backdrop-blur-glass">
      <div className="container mx-auto px-6 py-8">
        <div className="text-center">
          <p className="text-white/60">
            © {currentYear} Liquid Glass Blog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
