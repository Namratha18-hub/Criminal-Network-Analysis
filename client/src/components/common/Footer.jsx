export default function Footer() {
  return (
    <footer className="border-t border-borderColor/50 bg-bgSecondary py-10">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold text-textPrimary">NetraGraph</h3>
          <p className="mt-2 text-sm text-textSecondary">
            AI-powered criminal network analysis platform for secure, evidence-backed intelligence workflows.
          </p>
        </div>
        <div className="text-sm text-textSecondary md:text-right">
          <p>Authorized personnel only. All activity is logged.</p>
          <p className="mt-2">© {new Date().getFullYear()} NetraGraph. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
