import React from "react";
import LayoutMobile from "../../components/moleculs/layoutMobile";
import { useUserProvider } from "../../utils/UserContext";

const Tagihan = () => {
  const { user } = useUserProvider();

  return (
    <>
      <LayoutMobile tab="tagihan" user={user}>
        <div className="flex items-center justify-center h-full">
          <h1 className="text-center">Tagihan</h1>
        </div>
      </LayoutMobile>
    </>
  );
};

export default Tagihan;
