
import React, { useEffect, useState } from "react";
import ModulePage from "../components/ModulePage";
import { useLanguage } from "../context/LanguageContext";
import API from "../api/axios";

export default function MarketPrices() {
  const { language } = useLanguage();
  const kn = language === "kn";

  const [district, setDistrict] = useState("");
  const [commodity, setCommodity] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [source, setSource] = useState("");
  const [totalRecords, setTotalRecords] = useState(0);

  const fetchPrices = async (event) => {
    if (event) event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await API.get("/market-prices/", {
        params: {
          district: district.trim() || undefined,
          commodity: commodity.trim() || undefined,
          limit: 100
        }
      });

      const data = response.data;

      setRecords(data.records || []);
      setSource(data.source || "");
      setTotalRecords(data.total_records || 0);
    } catch (err) {
      setRecords([]);

      setError(
        err.response?.data?.detail ||
        (kn
          ? "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
          : "Unable to retrieve market prices. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  const getField = (record, ...keys) => {
    for (const key of keys) {
      if (record[key] !== undefined && record[key] !== null) {
        return record[key];
      }
    }
    return "-";
  };

  return (
    <ModulePage
      title={
        kn ? "ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು" : "Agricultural Market Prices"
      }
      description={
        kn
          ? "ಕರ್ನಾಟಕದ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
          : "Explore agricultural market prices across Karnataka."
      }
    >
      {/* Search */}
      <form
        onSubmit={fetchPrices}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px"
        }}
      >
        <input
          type="text"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          placeholder={kn ? "ಜಿಲ್ಲೆಯ ಹೆಸರು" : "District name"}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            flex: "1",
            minWidth: "180px"
          }}
        />

        <input
          type="text"
          value={commodity}
          onChange={(e) => setCommodity(e.target.value)}
          placeholder={kn ? "ಬೆಳೆಯ ಹೆಸರು" : "Crop / Commodity"}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            flex: "1",
            minWidth: "180px"
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "8px",
            background: "#247a3d",
            color: "white",
            cursor: "pointer"
          }}
        >
          {loading
            ? (kn ? "ಹುಡುಕಲಾಗುತ್ತಿದೆ..." : "Loading...")
            : (kn ? "ಬೆಲೆಗಳನ್ನು ಹುಡುಕಿ" : "Search Prices")}
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <div className="notice">
          {kn
            ? "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ..."
            : "Loading market prices..."}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="notice">
          <strong>{kn ? "ಮಾಹಿತಿ" : "Notice"}</strong>
          <p>{error}</p>
        </div>
      )}

      {/* API Records */}
      {!loading && !error && (
        <>
          <div className="notice">
            <strong>{kn ? "ಮಾಹಿತಿ ಮೂಲ" : "Data Source"}</strong>
            <p>{source}</p>
            <p>
              {kn
                ? `ಒಟ್ಟು ದಾಖಲೆಗಳು: ${totalRecords}`
                : `Total records: ${totalRecords}`}
            </p>
          </div>

          <div style={{ overflowX: "auto", marginTop: "20px" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                minWidth: "750px"
              }}
            >
              <thead>
                <tr style={{ background: "#e8f3e9" }}>
                  {[
                    kn ? "ಜಿಲ್ಲೆ" : "District",
                    kn ? "ಮಾರುಕಟ್ಟೆ" : "Market",
                    kn ? "ಬೆಳೆ" : "Commodity",
                    kn ? "ದಿನಾಂಕ" : "Date",
                    kn ? "ಕನಿಷ್ಠ ಬೆಲೆ" : "Min Price",
                    kn ? "ಗರಿಷ್ಠ ಬೆಲೆ" : "Max Price",
                    kn ? "ಮಾದರಿ ಬೆಲೆ" : "Modal Price"
                  ].map((heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: "12px",
                        border: "1px solid #ddd",
                        textAlign: "left"
                      }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {records.map((record, index) => (
                  <tr key={index}>
                    <td>{getField(record, "district")}</td>
                    <td>{getField(record, "market")}</td>
                    <td>{getField(record, "commodity")}</td>
                    <td>{getField(record, "arrival_date", "date")}</td>
                    <td>₹{getField(record, "min_price")}</td>
                    <td>₹{getField(record, "max_price")}</td>
                    <td>₹{getField(record, "modal_price")}</td>
                  </tr>
                ))}

                {records.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      style={{
                        padding: "20px",
                        textAlign: "center"
                      }}
                    >
                      {kn
                        ? "ಯಾವುದೇ ದಾಖಲೆಗಳು ಲಭ್ಯವಿಲ್ಲ."
                        : "No market records available."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Official Karnataka Government Website */}
      <div className="notice" style={{ marginTop: "30px" }}>
        <h3>
          {kn
            ? "ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ವೆಬ್‌ಸೈಟ್"
            : "Official Karnataka Agricultural Market Website"}
        </h3>

        <p>
          {kn
            ? "ಕೃಷಿ ಮಾರಾಟ ವಾಹಿನಿ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಕರ್ನಾಟಕದ ಕೃಷಿ ಮಾರುಕಟ್ಟೆಗಳ ಬೆಲೆ ಮತ್ತು ಇತರ ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."
            : "Visit Krishi Marata Vahini to explore Karnataka agricultural market prices and related market information."}
        </p>

        <a
          href="https://krishimaratavahini.karnataka.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "12px 20px",
            background: "#247a3d",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            marginTop: "10px"
          }}
        >
          {kn
            ? "ಕೃಷಿ ಮಾರಾಟ ವಾಹಿನಿ ತೆರೆಯಿರಿ"
            : "Open Krishi Marata Vahini"} ↗
        </a>
      </div>

    </ModulePage>
  );
}
