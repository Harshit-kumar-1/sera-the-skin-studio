export function SiteLoader() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="site-loader"
      role="status"
    >
      <div className="site-loader-content">
        <div aria-hidden="true" className="site-loader-mark">
          <span className="site-loader-symbol">✳</span>
        </div>
        <p className="site-loader-wordmark">SÉRA</p>
        <p className="site-loader-caption">SKIN STUDIO</p>
        <div aria-hidden="true" className="site-loader-progress">
          <span />
        </div>
        <p className="site-loader-message">
          Preparing your <em>moment.</em>
        </p>
      </div>
    </div>
  );
}
