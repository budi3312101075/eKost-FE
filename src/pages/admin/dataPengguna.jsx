import React from "react";
import axios from "axios";
import Layout from "../../components/moleculs/layout";
import BreadCrumbs from "../../components/atoms/breadCrumbs";
import { useState, useEffect } from "react";
import { DataPenggunaTable } from "../../components/moleculs/table";

const DataPengguna = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getDataPengguna = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/dataPengguna`);
      setData(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDataPengguna();
  }, []);

  return (
    <>
      <Layout>
        <BreadCrumbs
          breadcrumbs={[
            { name: "Dashboard", link: "/" },
            { name: "Data Pengguna", link: "/users" },
          ]}
        />
        <DataPenggunaTable data={data} loading={loading} />
      </Layout>
    </>
  );
};

export default DataPengguna;
