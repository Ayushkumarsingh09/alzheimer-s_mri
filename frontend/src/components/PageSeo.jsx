import SeoHead from './SeoHead';
import StructuredData from './StructuredData';
import { PAGE_SEO, getSchemasForPage } from '../utils/seo';

/**
 * Combined SEO wrapper — use pageKey from PAGE_SEO or pass custom props.
 */
function PageSeo({ pageKey, title, description, path, noindex, keywords, extraSchemas = [] }) {
  const seo = pageKey ? PAGE_SEO[pageKey] : null;
  const resolvedTitle = title || seo?.title;
  const resolvedDescription = description || seo?.description;
  const resolvedPath = path ?? seo?.path ?? '/';
  const resolvedNoindex = noindex ?? seo?.noindex ?? false;

  const schemas = pageKey
    ? [...getSchemasForPage(pageKey), ...extraSchemas]
    : extraSchemas;

  return (
    <>
      <SeoHead
        title={resolvedTitle}
        description={resolvedDescription}
        path={resolvedPath}
        noindex={resolvedNoindex}
        keywords={keywords}
      />
      {schemas.length > 0 && <StructuredData schemas={schemas} />}
    </>
  );
}

export default PageSeo;
