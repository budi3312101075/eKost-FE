import React from "react";
import Layout from "../../components/moleculs/layout";
import BreadCrumbs from "../../components/atoms/breadCrumbs";

const PembayaranAdmin = () => {
  return (
    <>
      <Layout>
        <BreadCrumbs
          breadcrumbs={[
            { name: "Dashboard", link: "/" },
            { name: "Pembayaran", link: "/pembayaran" },
          ]}
        />
        <div className="flex items-center justify-center h-full">
          <h1>Pembayaran</h1>
        </div>
      </Layout>
    </>
  );
};

export default PembayaranAdmin;
