import React, { useEffect, useState } from "react";
import { getUsageInfoListRequest } from "redux/actions/employeeUsageInfoAction";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import _isEmpty from "lodash/isEmpty";
import _get from "lodash/get";
import _isNil from "lodash/isNil";
import util from "util";
import constants from "utils/constants";
import Loading from "components/common/Loading";
import ReservationItem from "components/usageInfo/ReservationItem";
import TopMenu from "components/common/TopMenu";
import PaginationLazyLoadCustom from "components/pagination/LazyLoadCustom";
import Link from "next/link";
import ButtonBackToTop from "components/common/ButtonBackToTop";

const UsageInfoPage = (props) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [pageQuery, setPageQuery] = useState(1);
  const [usageInfoListData, setUsageInfoListData] = useState({});
  const [usageInfoListPagination, setUsageInfoListPagination] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFinish, setIsFinish] = useState(false);
  const [tabStatus, setTabStatus] = useState(constants.RESERVATION_STATUS_VALUE.Reserved);
  const [isDispatch, setIsDispatch] = useState(true);

  const { usageInfoList } = useSelector((state) => state.usageInfo);
  useEffect(() => {
    if (router.isReady) {
      setTabStatus(router?.query?.status);
      setUsageInfoListData([]);
    }
  }, [router]);
  const handleResetState = () => {
    setPageQuery(1);
    setUsageInfoListData({});
    setUsageInfoListPagination({});
    setIsLoading(false);
    setIsFinish(false);
  };
  const handleChangeTab = (status) => {
    if (status != tabStatus) {
      setIsDispatch(false);
    }
    handleResetState();
  };
  useEffect(() => {
    const data = _get(usageInfoList, "data", []);
    const pagination = _get(usageInfoList, "pagination", {});
    setIsLoading(usageInfoList.loading);
    setIsFinish(usageInfoList.isFinish);
    if (!_isEmpty(data)) {
      let newData = data;
      if (!_isEmpty(usageInfoListData)) {
        newData = [...usageInfoListData, ...data];
      }
      setUsageInfoListData(newData);
      setUsageInfoListPagination(pagination);
    }
    }, [usageInfoList]);// eslint-disable-line

  useEffect(() => {
    if (router.isReady) {
      let status = router?.query?.status || constants.RESERVATION_STATUS_VALUE.Reserved;
      if (!_isNil(status) && isDispatch) {
        dispatch(
          getUsageInfoListRequest({
            limit: constants.PAGINATION_DEFAULT.RESERVATION.LIMIT,
            status: status,
            page: pageQuery
          })
        );
      }
      setIsDispatch(true);
    }
  }, [router, tabStatus, pageQuery, dispatch, isDispatch]);

  const [refObserver] = PaginationLazyLoadCustom(
    {
      params: {
        limit: constants.PAGINATION_DEFAULT.RESERVATION.LIMIT,
        page: constants.PAGINATION_DEFAULT.RESERVATION.PAGE
      }
    },
    setPageQuery
  );

  const tabLine = () => {
    const hrefStatus = `/my-page/?status=%s`;
    return (
      <div className="tab-line">
        <Link href={util.format(hrefStatus, constants.RESERVATION_STATUS_VALUE.Reserved)} passHref>
          <span
            onClick={() => handleChangeTab(constants.RESERVATION_STATUS_VALUE.Reserved)}
            className={_isNil(tabStatus) || tabStatus === constants.RESERVATION_STATUS_VALUE.Reserved ? "active" : ""}
          >
            予約中
          </span>
        </Link>
        <Link href={util.format(hrefStatus, constants.RESERVATION_STATUS_VALUE.Arrived)} passHref>
          <span
            onClick={() => handleChangeTab(constants.RESERVATION_STATUS_VALUE.Arrived)}
            className={tabStatus === constants.RESERVATION_STATUS_VALUE.Arrived ? "active" : ""}
          >
            来店済み
          </span>
        </Link>
        <Link href={util.format(hrefStatus, constants.RESERVATION_STATUS_VALUE.Canceled)} passHref>
          <span
            onClick={() => handleChangeTab(constants.RESERVATION_STATUS_VALUE.Canceled)}
            className={tabStatus === constants.RESERVATION_STATUS_VALUE.Canceled ? "active" : ""}
          >
            キャンセル
          </span>
        </Link>
      </div>
    );
  };

  const totalResults = () => {
    return <div className="total-results">{usageInfoListPagination.total || 0}予約</div>;
  };

  return (
    <>
      <TopMenu handleChangeTab={handleChangeTab} />
      <div className="container employee-usage-info">
        {tabLine()}

        {!_isEmpty(usageInfoListData) ? (
          <>
            {totalResults()}
            {usageInfoListData.length > 0 &&
              usageInfoListData.map((item) => {
                return <ReservationItem key={item._id} {...item} />;
              })}
            {!isFinish && (
              <div ref={refObserver} style={{ width: "100%" }}>
                {isLoading && (
                  <div className="d-flex justify-content-center mt-3">
                    <Loading />
                  </div>
                )}
              </div>
            )}
            <ButtonBackToTop />
          </>
        ) : (
          !isLoading && (
            <section className="item">
              <div className="row">データなし</div>
            </section>
          )
        )}
      </div>
    </>
  );
};

export default UsageInfoPage;
