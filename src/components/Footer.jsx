export default function Footer() {
  return (
    <footer id="contact" className="footer">

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} Andrea Åstrand
        </span>

        <a
          href="https://www.linkedin.com/in/andrea-åstrand/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn ↗
        </a>

        <a href="#top">
          Back to top ↑
        </a>

      </div>

    </footer>
  );
}
