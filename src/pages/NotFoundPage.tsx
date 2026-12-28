import { Layout } from '../components/Layout';

export function NotFoundPage() {
  return (
    <Layout page="not-found">
      <div className="shell flex min-h-[60dvh] flex-col justify-center py-20">
        <p className="text-lg font-semibold text-petrol">404</p>
        <h1 className="mt-2 text-section font-bold">
          No <mark>match</mark> for this page
        </h1>
        <p className="mt-4 max-w-md text-lede text-muted">
          The address may be mistyped, or the page may have moved. These two are always here.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className="btn btn-primary">
            Go to the portfolio
          </a>
          <a href="/resume" className="btn btn-outline">
            Read my resume
          </a>
        </div>
      </div>
    </Layout>
  );
}
