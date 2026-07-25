import React, { useEffect, useState } from "react";
import Layout from "../../components/moleculs/layout";
import BreadCrumbs from "../../components/atoms/breadCrumbs";
import axios from "axios";
import { PembayaranTable } from "../../components/moleculs/table";

const PembayaranAdmin = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("/pembayaranAdmin");
      setData(response.data.data);
    } catch (error) {
      setError(error.response?.data?.message);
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
            { name: "Pembayaran", link: "/pembayaran" },
          ]}
        />

        {error && (
          <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        <PembayaranTable data={data} loading={loading} getData={getData} />
      </Layout>
    </>
  );
};

export default PembayaranAdmin;
