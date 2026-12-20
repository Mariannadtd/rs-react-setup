export function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-card">
        <p className="eyebrow">About the project</p>
        <h1>Character Catalog</h1>

        <p>
          This application was created by <strong>Mariannadtd</strong> as part of the RS School
          React course.
        </p>

        <div className="about-links">
          <a href="https://github.com/Mariannadtd" target="_blank" rel="noreferrer">
            GitHub profile
          </a>

          <a href="https://rs.school/courses/reactjs" target="_blank" rel="noreferrer">
            RS School React course
          </a>
        </div>
      </section>
    </main>
  );
}
