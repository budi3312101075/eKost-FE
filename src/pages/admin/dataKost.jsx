import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../../components/moleculs/layout";
import BreadCrumbs from "../../components/atoms/breadCrumbs";
import { KostTable } from "../../components/moleculs/table";
import { Button } from "../../components/atoms/button";
import { ModalAddKost } from "../../components/atoms/modal";

const DataKost = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const data = await axios.get(`/detailKost`);
      setData(data.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <Layout>
        <BreadCrumbs
          breadcrumbs={[
            { name: "Dashboard", link: "/" },
            { name: "Data Kost", link: "/data-kost" },
          ]}
        />

        <Button name="Tambah Kost" action="ModalAddKost" />
        <KostTable data={data} loading={loading} getData={getData} />
      </Layout>

      <ModalAddKost idModal="ModalAddKost" onSuccess={getData} />
    </>
  );
};

export default DataKost;
