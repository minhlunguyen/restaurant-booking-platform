import Link from "next/link";
import { HOME_PAGE } from "config/AllLink";
import Image from "next/image";

export default function RegistrationCompletePage() {
  return (
    <>
      <div className="container sign-page page-notification">
        <div className="row box-inner page-noti-complete">
          <div className="col-12 d-flex justify-content-center">
            <div className="modal-confirm">
              <div className="img-confirm-success mt-4">
                <Image src="/images/iconSetPWComplete.svg" alt="" layout="fill" />
              </div>
              <div className="d-flex justify-content-center flex-column">
                <span className="text-center title-confirm-success">
                  プロフィールの更新が <br />
                  完了しました
                </span>
                <p className="text-center description-confirm-success">今すぐ予約を開始できます</p>
              </div>
              <div className="btn-noti-confirm">
                <Link href={HOME_PAGE} passHref>
                  <button className="btn btn-submit">
                    <span>Topへ</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
