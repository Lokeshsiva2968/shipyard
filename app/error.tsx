"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: unknown;
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="not-found container">
      <span className="not-found__mark" aria-hidden="true">!</span>
      <p className="eyebrow">A quick detour</p>
      <h1>Something went<br /><em>off course.</em></h1>
      <p className="not-found__description">
        We hit an unexpected snag. Give it another try.
      </p>
      <button className="button button--dark" type="button" onClick={reset}>
        Try again <span aria-hidden="true">↻</span>
      </button>
    </section>
  );
}
