import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { graduateService } from "../services/graduateService.js";
import { getCurrentYear } from "../utils/date.js";
import PizzaLoader from "../components/loading/PizzaLoader.jsx";

const displayDate = (value) => {
  if (!value) return "Field Empty";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDate("en-GB");
};

function ViewGraduatePage() {
  const { graduateId } = useParams();
  const [graduate, setGraduate] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    graduateService.getById(graduateId)
      .then((data) => { setGraduate(data); setStatus("ready"); })
      .catch(() => setStatus("error"));
  }, [graduateId]);

  const name = graduate?.fullName || [graduate?.name, graduate?.surname].filter(Boolean).join(" ") || "Name missing";

  return (
    <section className="page-section">
      <div className="page-heading">
        <div><p className="page-eyebrow">Level Up {getCurrentYear()}</p><h1>View Graduate Details</h1></div>
        <div className="retro-stripes heading-stripes" />
      </div>

      {status === "loading" && <div className="table-message"><PizzaLoader label="Loading graduate" /></div>}
      {status === "error" && <p className="table-message table-error">Could not load this graduate.</p>}

      {status === "ready" && (
        <div className="graduate-details">
          <div className="detail-name">{name}</div>
          <dl className="detail-grid">
            <div><dt>Phone number</dt><dd>{graduate.phoneNumber ?? graduate.phone ?? "Field Empty"}</dd></div>
            <div><dt>Email address</dt><dd>{graduate.emailAddress ?? graduate.email ?? "Field Empty"}</dd></div>
            <div><dt>Age</dt><dd>{graduate.age ?? "Field Empty"}</dd></div>
          </dl>
          <dl className="detail-grid detail-grid-bottom">
            <div><dt>Date created</dt><dd>{displayDate(graduate.dateCreated ?? graduate.createdAt)}</dd></div>
            <div><dt>Last edited</dt><dd>{displayDate(graduate.lastEdited ?? graduate.updatedAt)}</dd></div>
          </dl>
        </div>
      )}
    </section>
  );
}

export default ViewGraduatePage;
