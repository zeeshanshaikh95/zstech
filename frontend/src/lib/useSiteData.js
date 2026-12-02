import { useEffect, useState } from 'react';
import { loadSiteContent, mergeSiteData } from './siteContent.js';

// Starts with the static build data, then applies content edited in the admin panel.
export default function useSiteData(base) {
  const [data, setData] = useState(base);

  useEffect(() => {
    let alive = true;
    loadSiteContent().then((rows) => {
      if (alive && Array.isArray(rows) && rows.length) setData(mergeSiteData(base, rows));
    });
    return () => {
      alive = false;
    };
  }, [base]);

  return data;
}
