import { useEffect, useRef } from 'react';

/**
 * Injects JSON-LD structured data scripts into document head.
 */
function StructuredData({ schemas = [] }) {
  const scriptRefs = useRef([]);

  useEffect(() => {
    scriptRefs.current.forEach((el) => el.remove());
    scriptRefs.current = [];

    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = `structured-data-${index}`;
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      scriptRefs.current.push(script);
    });

    return () => {
      scriptRefs.current.forEach((el) => el.remove());
      scriptRefs.current = [];
    };
  }, [schemas]);

  return null;
}

export default StructuredData;
