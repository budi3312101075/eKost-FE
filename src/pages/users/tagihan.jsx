import React from "react";
import LayoutMobile from "../../components/moleculs/layoutMobile";

const dummyUser = {
  nama: "Budi Prayoga",
  kamar: "Kamar - 1",
  kost: "Kost Batam Center 1",
  jatuhTempo: 31,
  status: "nunggak",
  tagihan: 850000,
};

const Tagihan = () => {
  return (
    <>
      <LayoutMobile tab="tagihan" user={dummyUser}>
        <div className="flex items-center justify-center h-full">
          <h1 className="text-center">Tagihan</h1>
        </div>
      </LayoutMobile>
    </>
  );
};

export default Tagihan;
