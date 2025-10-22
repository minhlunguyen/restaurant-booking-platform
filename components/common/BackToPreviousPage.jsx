import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { HOME_PAGE } from "config/AllLink";
import Image from "next/image";

export default function BackToPreviousPage(props) {
  const { label } = props;
  const router = useRouter();

  return (
    <div className="bg-header-center">
      <div className="bg-header d-flex justify-content-center bg-white">
        <div onClick={() => router.back()} className="arrow-back">
          <i className="glyphicon arrow-left"></i>
        </div>
        <div className="top-menu">
          <Link href={HOME_PAGE} passHref>
            <div className="bg-img cursor-pointer bg-img-center">
              <Image src={"/img/brand-logo@2x.svg"} alt="" layout="fill" />
            </div>
          </Link>
        </div>
      </div>
      {label && (
        <div className="bg-header d-flex justify-content-center bg-white label-top-menu">
          <b>{label}</b>
        </div>
      )}
    </div>
  );
}
