import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useRouter } from "next/router";

function PaginationLazyLoad(config, setPageQuery = () => {}) {
  const router = useRouter();
  const [refObserver, inView] = useInView({
    rootMargin: "100px 0px"
  });
  const [params, setParams] = useState(config.params);

  useEffect(() => {
    if (!router.isReady) return;
    setParams((params) => ({ ...params, page: 1 }));
  }, [router]);

  useEffect(() => {
    if (inView) {
      setParams((params) => ({ ...params, page: params.page + 1 }));
    }
  }, [inView]);

  useEffect(() => {
    if (setPageQuery) {
      setPageQuery(params.page);
    }
  }, [params.page, setPageQuery]);
  return [refObserver];
}

export default PaginationLazyLoad;
