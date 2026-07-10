import React, { useState } from "react";
import emailjs from "@emailjs/browser";

function SmartAccident() {
  const [status, setStatus] = useState("Idle");
  const [mapLink, setMapLink] = useState("");
  const [userCancelled, setUserCancelled] = useState(false);

  const speak = (message) => {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  const voiceEmergency = () => {
    speak(
      "Emergency. Accident detected. Please check the live location immediately."
    );
  };

  const sendEmail = (link) => {
    emailjs
      .send(
        "service_cl8swy2",
        "template_42fbdy9",
        {
          message: `🚨 Accident Alert Detected! Location: ${link}`,
          location: link,
        },
        "bnTILkqwpnN_s0ZGZ"
      )
      .then(() => {
        setStatus("Emergency Email Sent");
        alert("Email Sent Successfully");
      })
      .catch((error) => {
        console.log(error);
        alert("Email Sending Failed");
      });
  };

  const sendWhatsapp = (link) => {
  const phone = "917997653323";

  const message = `🚨 Emergency Accident Alert 🚨

   Possible accident detected.

Live Location:
${link}

Please respond immediately.`;

  window.location.href =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
  const cancelAlert = () => {
    setUserCancelled(true);
    setStatus("User Safe");
    speak("Alert Cancelled");
  };

  const startAccident = () => {
    setUserCancelled(false);
    setStatus("Accident Detected");

    speak("Accident detected. Press cancel if you are safe.");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const locationLink = `https://maps.google.com/?q=${lat},${lon}`;

        setMapLink(locationLink);
        setStatus("Waiting for User Response...");

        setTimeout(() => {
          if (!userCancelled) {
            sendEmail(locationLink);
            sendWhatsapp(locationLink);
            voiceEmergency();

            setTimeout(() => {
              window.location.href = "tel:7997653323";
            }, 3000);
          } else {
            setStatus("Alert Cancelled");
          }
        }, 10000);
      },
      (error) => {
        console.log(error);
        alert("Location Permission Denied");
      }
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        textAlign: "center",
        padding: "20px",
        color: "white",
        background:
          "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
      }}
    >
      <h1>🚨 Smart Accident Detection System</h1>

      <h3>Status: {status}</h3>

      <button
        onClick={startAccident}
        style={{
          background: "red",
          color: "white",
          padding: "12px 20px",
          margin: "10px",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Trigger Accident
      </button>

      <button
        onClick={cancelAlert}
        style={{
          background: "green",
          color: "white",
          padding: "12px 20px",
          margin: "10px",
          border: "none",
          borderRadius: "8px",
        }}
      >
        Cancel Alert
      </button>

      <br />

      <a href="tel:108">
        <button
          style={{
            background: "dodgerblue",
            color: "white",
            padding: "12px 20px",
            marginTop: "10px",
            border: "none",
            borderRadius: "8px",
          }}
        >
          Call 108
        </button>
      </a>

      {mapLink && (
        <div style={{ marginTop: "20px" }}>
          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            style={{ color: "yellow" }}
          >
            Open Live Location
          </a>

          <br />
          <br />

          <iframe
            title="location"
            width="400"
            height="300"
            src={`https://maps.google.com/maps?q=${mapLink
              .split("=")[1]}&z=15&output=embed`}
          />
        </div>
      )}
    </div>
  );
}

export default SmartAccident;