type Props = {
  title: string
  copy: string
}

export function SimplePage({ title, copy }: Props) {
  return (
    <div className="page simple">
      <header className="topbar">
        <span />
        <h1>{title}</h1>
        <span />
      </header>
      <p className="description">{copy}</p>
    </div>
  )
}
