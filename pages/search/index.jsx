import React, { useEffect, useState } from "react";
import TopBackgroundSearch from "components/common/TopBackgroundSearch";
import SearchForm from "components/search/SearchForm";
import Loading from "components/common/Loading";
import { HOME_PAGE } from "config/AllLink";
import _isEmpty from "lodash/isEmpty";
import helpers from "utils/helpers";
import { useRouter } from "next/router";

const SearchPage = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (!router.isReady) return;
    const userLogged = helpers.getUserLogged();
    if (_isEmpty(userLogged)) {
      router.push("/signin");
    } else {
      setIsLoading(false);
    }
  }, [router]);

  return (
    <>
      <div className="container search-page">
        {isLoading ? (
          <div className="d-flex justify-content-center loading">
            <Loading />
          </div>
        ) : (
          <div className="row">
            <TopBackgroundSearch title="レストラン検索" link={HOME_PAGE} />
            <div className="col-12 d-flex justify-content-center mb-3">
              <div className="modal-search-form">
                <SearchForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SearchPage;
