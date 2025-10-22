import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useRouter } from "next/router";
import _isArray from "lodash/isArray";

function PaginationLazyLoadWithQuery(config) {
  const router = useRouter();
  const [refObserver, inView] = useInView({
    rootMargin: "200px 0px"
  });
  const [params, setParams] = useState(config.params);

  useEffect(() => {
    if (!router.isReady) return;
    if (inView) {
      const paramWithQuery = {
        ...params,
        ...router.query,
        purpose: router.query?.purpose
          ? _isArray(router.query.purpose)
            ? router.query.purpose
            : [router.query.purpose]
          : [],
        area: router.query?.area ? (_isArray(router.query.area) ? router.query.area : [router.query.area]) : []
      };
      setParams((params) => ({ ...params, page: params.page + 1 }));
      config["func"](paramWithQuery);
    }
  }, [router, inView]);// eslint-disable-line
  return [refObserver];
}

export default PaginationLazyLoadWithQuery;
