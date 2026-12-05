import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { graduateService } from "../services/graduateService.js";
import { paths } from "../routes/paths.js";
import { getCurrentYear } from "../utils/date.js";
import PizzaLoader from "../components/loading/PizzaLoader.jsx";

const getValue = (graduate, ...keys) => {
  for (const key of keys) {
    if (graduate[key] !== undefined && graduate[key] !== null) return graduate[key];
  }
  return "";
};

const errorMessage = (error, fallback) =>
  error instanceof Error ? error.message : fallback;

function UpdateGraduatePage() {
  const { graduateId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", surname: "", phoneNumber: "", emailAddress: "", dateOfBirth: "" });
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    graduateService.getById(graduateId)
      .then((graduate) => {
        if (!graduate) {
          setError("The API returned no graduate details.");
          setStatus("load-error");
          return;
        }
        setForm({
          name: getValue(graduate, "name", "Name") || getValue(graduate, "fullName", "FullName").split(" ")[0] || "",
          surname: getValue(graduate, "surname", "Surname") || getValue(graduate, "fullName", "FullName").split(" ").slice(1).join(" "),
          phoneNumber: getValue(graduate, "phoneNumber", "PhoneNumber", "phone", "Phone"),
          emailAddress: getValue(graduate, "emailAddress", "EmailAddress", "email", "Email"),
          dateOfBirth: getValue(graduate, "dateOfBirth", "DateOfBirth")?.slice(0, 10) ?? "",
        });
        setStatus("ready");
      })
      .catch((requestError) => {
        setError(errorMessage(requestError, "Could not load this graduate."));
        setStatus("load-error");
      });
  }, [graduateId]);

  const setField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("saving");
    try {
      await graduateService.update(graduateId, form);
      navigate(paths.viewGraduate(graduateId));
    } catch (requestError) {
      setError(errorMessage(requestError, "Could not update this graduate."));
      setStatus("save-error");
    }
  };

  return (
    <section className="page-section graduate-create-page graduate-update-page">
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">Level Up {getCurrentYear()}</p>
          <h1>Update Graduate</h1>
        </div>
        <div className="heading-comic" aria-hidden="true">
          <span className="heading-stripes-stripes" />
          <span className="heading-burst">Power up</span>
        </div>
      </div>

      {status === "loading" && <div className="table-message"><PizzaLoader label="Loading graduate" /></div>}
      {status === "load-error" && <p className="table-message table-error" role="alert">{error}</p>}

      {(status === "ready" || status === "saving" || status === "save-error") && (
        <div className="graduate-form-shell">
          <span className="form-comic-tag" aria-hidden="true">Upgrade</span>
          {status === "save-error" && <p className="form-error" role="alert">{error}</p>}
          <form className="graduate-form" onSubmit={submit}>
            <label><span>Name</span><input name="name" value={form.name} onChange={setField} required /></label>
            <label><span>Surname</span><input name="surname" value={form.surname} onChange={setField} required /></label>
            <label><span>Phone number</span><input name="phoneNumber" value={form.phoneNumber} onChange={setField} required /></label>
            <label><span>Email address</span><input type="email" name="emailAddress" value={form.emailAddress} onChange={setField} required /></label>
            <label><span>Date of birth</span><input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={setField} required /></label>
            <button className="action-button submit-button" type="submit" disabled={status === "saving"}>
              {status === "saving" ? (
                <span className="submit-loading"><PizzaLoader label="Updating" /></span>
              ) : (
                <span>Update graduates</span>
              )}
              <img src="/assets/icons/rocket_white.webp" alt="" />
            </button>
          </form>
        </div>
      )}
    </section>
  );
}

export default UpdateGraduatePage;
