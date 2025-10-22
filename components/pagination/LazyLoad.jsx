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
    if (router.isReady) {
      setParams((params) => ({ ...params, page: 1 }));
    }
  }, [router]);
  useEffect(() => {
    if (inView) {
      setParams((params) => ({ ...params, page: params.page + 1 }));
      config["func"](params);
      if (setPageQuery) {
        setPageQuery(params.page);
      }
    }
  }, [inView]);// eslint-disable-line
  return [refObserver];
}

export default PaginationLazyLoad;
