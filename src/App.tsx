const links = [
  { label: 'Email', href: 'mailto:contact@christianarmstrong.co.uk' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chrisarmo/' },
  { label: 'Instagram', href: 'https://www.instagram.com/christianrhymes/' },
]

export default function App() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-neutral-500">Christian Armstrong</p>
      <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">Hi, I&apos;m Christian.</h1>
      <p className="mb-2 text-xl text-neutral-600 dark:text-neutral-400">Web Developer / UX Developer</p>
      <p className="mb-10 text-xl text-neutral-600 dark:text-neutral-400">Ecommerce / Digital Business</p>
      <ul className="flex flex-wrap gap-4">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="inline-block rounded-full border border-neutral-300 px-5 py-2 font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <footer className="mt-24 text-sm text-neutral-500">
        © Christian Armstrong {new Date().getFullYear()} ·{' '}
        <a href="privacy-policy/" className="hover:underline">Privacy policy</a>
      </footer>
    </main>
  )
}
