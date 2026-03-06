import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function CertificateView() {

  const { certificateId } = useParams();
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {

    const fetchCertificate = async () => {

      try {

        const res = await axios.get(
          `http://localhost:5000/api/certificates/verify/${certificateId}`
        );

        if (res.data.valid) {
          setCertificate(res.data.certificate);
        }

      } catch (err) {
        console.log(err);
      }

    };

    fetchCertificate();

  }, [certificateId]);


  const downloadCertificate = () => {
    window.print();
  };


  if (!certificate) {
    return <h2 style={{ textAlign: "center" }}>Loading Certificate...</h2>;
  }


  return (

    <div style={{ textAlign: "center", marginTop: "30px" }}>

      <div
        id="certificate"
        style={{
          width: "1100px",
          height: "650px",
          margin: "auto",
          position: "relative"
        }}
      >

        {/* TEMPLATE IMAGE */}

        <img
          src="/certificate-bg.png"
          alt="certificate"
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            left: 0,
            top: 0,
            zIndex: 0
          }}
        />

        {/* CONTENT */}

        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            paddingTop: "120px"
          }}
        >

          <h2>
            Dr. Vithalrao Vikhe Patil College of Engineering
          </h2>

          <p style={{ marginTop: "40px" }}>
            This certificate is proudly presented to
          </p>

          <h1
  style={{
    fontFamily: "Great Vibes",
    fontSize: "52px",
    marginTop: "15px",
    letterSpacing: "2px",
    fontWeight: "normal"
  }}
>
  {certificate.participantName}
</h1>

          <p style={{ marginTop: "25px" }}>
            has successfully participated in
          </p>

       <h2 style={{
  fontFamily: "Playfair Display",
  fontSize: "36px",
  marginTop: "10px"
}}>
          </h2>

          <p style={{ marginTop: "60px" }}>
            Certificate ID: <b>{certificate.certificateId}</b>
          </p>

        </div>


        {/* QR CODE */}

        <img
          src={certificate.qrCode}
          alt="QR"
          style={{
            position: "absolute",
            bottom: "60px",
            right: "90px",
            width: "110px",
            zIndex: 2
          }}
        />

      </div>


      <br />

      <button
        onClick={downloadCertificate}
        style={{
          padding: "12px 28px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Download Certificate
      </button>


      <style>
        {`
        @media print {

          body * {
            visibility: hidden;
          }

          #certificate, #certificate * {
            visibility: visible;
          }

          #certificate {
            position: absolute;
            left: 0;
            top: 0;
          }

        }
        `}
      </style>

    </div>

  );

}