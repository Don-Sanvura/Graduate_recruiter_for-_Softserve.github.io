import { useState } from "react";
import { useNavigate } from "react-router";
import { graduateService } from "../services/graduateService.js";
import { paths } from "../routes/paths.js";
import { getCurrentYear } from "../utils/date.js";
import PizzaLoader from "../components/loading/PizzaLoader.jsx";

function CreateGraduatePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", surname: "", phoneNumber: "", emailAddress: "", dateOfBirth: "" });
  const [status, setStatus] = useState("idle");

  const setField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setStatus("saving");
    try {
      await graduateService.create(form);
      navigate(paths.graduates);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="page-section graduate-create-page">
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">Level Up {getCurrentYear()}</p>
          <h1>Create Graduate</h1>
        </div>
        <div className="heading-comic" aria-hidden="true">
          <span className="heading-stripes-stripes" />
          <span className="heading-burst">New recruit</span>
        </div>
      </div>

      <div className="graduate-form-shell">
        <span className="form-comic-tag" aria-hidden="true">Level 01</span>
        <form className="graduate-form" onSubmit={submit}>
          <label><span>Name</span><input name="name" value={form.name} onChange={setField} required /></label>
          <label><span>Surname</span><input name="surname" value={form.surname} onChange={setField} required /></label>
          <label><span>Phone number</span><input name="phoneNumber" value={form.phoneNumber} onChange={setField} required /></label>
          <label><span>Email address</span><input type="email" name="emailAddress" value={form.emailAddress} onChange={setField} required /></label>
          <label><span>Date of birth</span><input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={setField} required /></label>
          <button className="action-button submit-button" type="submit" disabled={status === "saving"}>
            {status === "saving" ? (
              <span className="submit-loading"><PizzaLoader label="Adding" /></span>
            ) : (
              <span>Add new graduates</span>
            )}
            <img src="/assets/icons/rocket_white.webp" alt="" />
          </button>
        </form>
      </div>
      {status === "error" && <p className="form-error">Could not add this graduate. Check the API and try again.</p>}
    </section>
  );
}

export default CreateGraduatePage;
