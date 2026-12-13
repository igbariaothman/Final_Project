import classes from "./alert.module.css";
import { useContext } from "react";
import { AlertContext } from "../../context/AlertContext";

function Alert() {
  const { alerts, removeAlert } = useContext(AlertContext);

  if (!alerts || alerts.length === 0) return null;

  return (
    <div className={classes.alertContainer}>
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`${classes.alert} ${classes[alert.type] || classes.info} ${
            alert.hide ? classes.hide : ""
          }`}
        >
          <span className={classes.messageText}>{alert.message}</span>

          <button
            type="button"
            aria-label="סגור התראה"
            className={classes.closeBtn}
            onClick={() => removeAlert(alert.id)}
          >
            ✕
          </button>

          <div className={classes.progress}></div>
        </div>
      ))}
    </div>
  );
}

export default Alert;