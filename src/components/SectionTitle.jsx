function SectionTitle({ label, title }) {
  return (
    <div className="mb-12 text-center">
        <p className="text-sm font-semibold tracking-widest text-cyan-500">
            {label}
        </p>
        <h2 className="mt-2 text-4xl font-bold">
            {title}
        </h2>
        <div className="mx-auto mt-4 h-1 w-20 rounded bg-linear-to-r from-purple-500 to-cyan-400" />
    </div>
  )
}

export default SectionTitle;