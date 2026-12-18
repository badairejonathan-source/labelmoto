"use client";
import { useEffect, useRef } from 'react';
import { articleMarkup } from './article-markup';
import { initArticle } from './interactions';
const stableMarkup = { __html: articleMarkup };
export default function ArticleInteractif() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.innerHTML = articleMarkup;
    const dispose = initArticle(el);
    return () => { dispose(); el.innerHTML = articleMarkup; };
  }, []);
  return <div ref={root} className="lm-scooter-2027" dangerouslySetInnerHTML={stableMarkup} />;
}
