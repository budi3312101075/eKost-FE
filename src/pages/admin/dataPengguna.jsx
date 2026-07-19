import React from "react";
import Layout from "../../components/moleculs/layout";
import BreadCrumbs from "../../components/atoms/breadCrumbs";

const DataPengguna = () => {
  return (
    <>
      <Layout>
        <BreadCrumbs
          breadcrumbs={[
            { name: "Dashboard", link: "/" },
            { name: "Data Pengguna", link: "/users" },
          ]}
        />
      </Layout>
    </>
  );
};

export default DataPengguna;
