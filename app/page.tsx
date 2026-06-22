import Image from "next/image";

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="avatar">
          <Image
            src="/11111.jpg"
            width={160}
            height={160}
            alt="Avatar"
            className="avatarImg"
          />
        </div>

        <div className="intro">
          <h1 className="name">Palawhat Suttama</h1>
          <p className="subtitle">Student  University</p>

          <p className="bio">Hi — I&apos;m a student studying at Khonkaen University. I enjoy building web UIs and learning modern frameworks.</p>

          <div className="actions">
            <a className="btn btnPrimary" href="mailto:kham@example.com" aria-label="Send email to Kham">Contact</a>

            <div className="socials" role="group" aria-label="Social links">
              <a className="socialBtn" href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.867 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.238-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.607.069-.607 1.004.071 1.532 1.032 1.532 1.032.892 1.529 2.341 1.087 2.91.832.091-.647.35-1.087.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.563 9.563 0 0112 6.844c.85.004 1.705.115 2.504.338 1.909-1.294 2.748-1.025 2.748-1.025.546 1.376.202 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.842-2.338 4.687-4.566 4.935.359.31.678.923.678 1.861 0 1.343-.012 2.426-.012 2.756 0 .268.18.58.688.482C19.135 20.165 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor" />
                </svg>
              </a>

              <a className="socialBtn" href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zM8.5 8h3.84v2.16h.05c.53-1 1.82-2.16 3.74-2.16C20.7 8 24 10.68 24 15.12V24h-4v-7.08c0-1.69-.03-3.86-2.35-3.86-2.36 0-2.72 1.84-2.72 3.74V24h-4V8z" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          <div className="infoGrid">
            <div className="infoCard">
              <div className="label">Student ID</div>
              <div className="value">673450473-2</div>
            </div>

            <div className="infoCard">
              <div className="label">University</div>
              <div className="value">Khonkaen University</div>
            </div>

            <div className="infoCard">
              <div className="label">Major</div>
              <div className="value">Computer Science</div>
            </div>

            <div className="infoCard">
              <div className="label">Social</div>
              <div className="value"><a href="#" className="link">Link</a></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">Made with — Built with Next.js</footer>
    </main>
  );
}

