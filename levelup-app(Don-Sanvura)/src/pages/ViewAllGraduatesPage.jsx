import { useEffect, useState } from "react";
import { Link } from "react-router";
import { graduateService } from "../services/graduateService.js";
import { paths } from "../routes/paths.js";
import { getCurrentYear } from "../utils/date.js";
import PizzaLoader from "../components/loading/PizzaLoader.jsx";

const getValue = (graduate, ...keys) => {
  for (const key of keys) {
    if (graduate[key] !== undefined && graduate[key] !== null && graduate[key] !== "") {
      return graduate[key];
    }
  }
  return "";
};

const graduateId = (graduate) =>
  getValue(graduate, "graduateId", "GraduateId", "graduateID", "GraduateID", "id", "ID");

const fullName = (graduate) => {
  const name = getValue(graduate, "name", "Name");
  const surname = getValue(graduate, "surname", "Surname");
  if (name || surname) {
    return [name, surname].filter(Boolean).join(" ");
  }
  const combinedName = getValue(graduate, "fullName", "FullName");
  return combinedName || "Name missing";
};

const emailAddress = (graduate) => getValue(graduate, "emailAddress", "EmailAddress", "email", "Email");
const phoneNumber = (graduate) => getValue(graduate, "phoneNumber", "PhoneNumber", "phone", "Phone");

function ViewAllGraduatesPage() {
  const [graduates, setGraduates] = useState([]);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("loading");
  const [deleteStatus, setDeleteStatus] = useState("idle");

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && deleteStatus !== "deleting") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected, deleteStatus]);

  useEffect(() => {
    let active = true;
    graduateService.getAll()
      .then((data) => {
        if (!active) return;
        setGraduates(Array.isArray(data) ? data : []);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => { active = false; };
  }, []);

  const confirmDelete = async () => {
    if (!selected) return;
    const id = graduateId(selected);
    if (!id) {
      setDeleteStatus("error");
      return;
    }

    setDeleteStatus("deleting");
    try {
      await graduateService.delete(id);
      setGraduates((current) => current.filter((graduate) => graduateId(graduate) !== id));
      setSelected(null);
      setDeleteStatus("idle");
    } catch {
      setDeleteStatus("error");
    }
  };

  const openDeleteDialog = (graduate) => {
    setSelected(graduate);
    setDeleteStatus("idle");
  };

  return (
    <section className="page-section graduate-list-page">
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">Level Up {getCurrentYear()}</p>
          <h1>Graduate List</h1>
        </div>
      </div>

      {status === "loading" && <div className="table-message"><PizzaLoader label="Loading graduates" /></div>}
      {status === "error" && <p className="table-message table-error">Could not load graduates. Check that the API is running.</p>}

      {status === "ready" && (
        <div className="graduate-list-table">
          <table>
            <caption className="sr-only">Graduate directory</caption>
            <thead>
              <tr>
                <th scope="col">Full name/names</th>
                <th scope="col">Contact details</th>
                <th scope="col" className="graduate-actions-head">Actions</th>
              </tr>
            </thead>

            {graduates.length === 0 ? (
              <tbody>
                <tr>
                  <td colSpan="3" className="graduate-list-empty">No graduates found</td>
                </tr>
              </tbody>
            ) : (
              <tbody>
                {graduates.map((graduate) => {
                  const email = emailAddress(graduate);
                  const phone = phoneNumber(graduate);

                  return (
                    <tr key={graduateId(graduate) ?? fullName(graduate)}>
                      <td className="graduate-list-name">{fullName(graduate)}</td>
                      <td className="graduate-list-contact">
                        <div className="contact-item">
                          <span className="contact-label">Email</span>
                          <span
                            className={email ? "contact-value" : "contact-placeholder"}
                            title={email || "Not provided"}
                          >
                            {email || "Not provided"}
                          </span>
                        </div>
                        <div className="contact-item">
                          <span className="contact-label">Phone</span>
                          <span
                            className={phone ? "contact-value" : "contact-placeholder"}
                            title={phone || "Not provided"}
                          >
                            {phone || "Not provided"}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="graduate-list-actions">
                          <Link className="graduate-action graduate-action-view" to={paths.viewGraduate(graduateId(graduate))}>View more</Link>
                          <Link className="graduate-action graduate-action-update" to={paths.updateGraduate(graduateId(graduate))}>Update</Link>
                          <button className="graduate-action graduate-action-delete" type="button" onClick={() => openDeleteDialog(graduate)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            )}
          </table>
        </div>
      )}

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => event.target === event.currentTarget && deleteStatus !== "deleting" && setSelected(null)}
        >
          <div className="delete-modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <p id="delete-title" className="modal-kicker">Delete graduate</p>
            <h2><span>Delete</span>{fullName(selected)}</h2>
            {deleteStatus === "error" && (
              <p className="form-error" role="alert">Could not delete this graduate. Please try again.</p>
            )}
            <button className="modal-button modal-delete" type="button" onClick={confirmDelete} disabled={deleteStatus === "deleting"}>
              {deleteStatus === "deleting" ? "Deleting..." : "Delete"}
            </button>
            <button className="modal-button modal-cancel" type="button" onClick={() => setSelected(null)} disabled={deleteStatus === "deleting"}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ViewAllGraduatesPage;
