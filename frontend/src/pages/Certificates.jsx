import React, { useState, useEffect } from "react";
import { certificatesAPI } from "../services/api";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    try {
      setLoading(true);
      const response = await certificatesAPI.getMyCertificates();
      setCertificates(response.data.certificates || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch certificates");
      console.error("Error fetching certificates:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (certificateId, certificateNumber) => {
    try {
      const response = await certificatesAPI.downloadCertificate(certificateId);
      
      // Create blob link to download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `certificate_${certificateNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error downloading certificate:", err);
      alert("Failed to download certificate");
    }
  };

  const getCertificateIcon = (type) => {
    switch (type) {
      case "participation":
        return "🎖️";
      case "appreciation":
        return "🏅";
      case "outstanding":
        return "⭐";
      case "winner":
        return "🏆";
      default:
        return "📜";
    }
  };

  const getCertificateColor = (type) => {
    switch (type) {
      case "participation":
        return "from-blue-100 to-blue-200 border-blue-300";
      case "appreciation":
        return "from-green-100 to-green-200 border-green-300";
      case "outstanding":
        return "from-purple-100 to-purple-200 border-purple-300";
      case "winner":
        return "from-yellow-100 to-yellow-200 border-yellow-300";
      default:
        return "from-gray-100 to-gray-200 border-gray-300";
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">My Certificates</h1>
        <div className="flex justify-center items-center h-64">
          <div className="text-xl">Loading certificates...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Certificates</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {certificates.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <div className="text-6xl mb-4">📜</div>
          <h2 className="text-2xl font-semibold mb-2">No Certificates Yet</h2>
          <p className="text-gray-600">
            Complete rounds and get approved by admin to receive certificates.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className={`bg-gradient-to-br ${getCertificateColor(
                cert.certificate_type
              )} p-6 rounded-lg shadow-lg border-2 hover:shadow-xl transition-shadow`}
            >
              <div className="text-center mb-4">
                <div className="text-6xl mb-2">
                  {getCertificateIcon(cert.certificate_type)}
                </div>
                <h3 className="text-xl font-bold capitalize mb-1">
                  {cert.certificate_type} Certificate
                </h3>
                <p className="text-sm text-gray-600">
                  Certificate #{cert.certificate_number}
                </p>
              </div>

              <div className="bg-white bg-opacity-50 rounded p-3 mb-4">
                <p className="text-sm text-gray-700">
                  <strong>Issued:</strong>{" "}
                  {new Date(cert.generated_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              <button
                onClick={() => handleDownload(cert.id, cert.certificate_number)}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>📥</span>
                <span>Download Certificate</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {certificates.length > 0 && (
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <span>ℹ️</span>
            <span>About Your Certificates</span>
          </h3>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>
              • <strong>Participation:</strong> Awarded for completing Round 1
            </li>
            <li>
              • <strong>Appreciation:</strong> Awarded for completing Round 2
            </li>
            <li>
              • <strong>Outstanding:</strong> Awarded for exceptional performance
            </li>
            <li>
              • <strong>Winner:</strong> Awarded to competition winners
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Certificates;

