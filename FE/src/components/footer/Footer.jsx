/**
- מודול: כותרת תחתונה
- תפקיד: הצגת קישורי מידע כלליים, מדיניות האתר וזכויות יוצרים דינמיות
 */

import { Link } from "react-router-dom";
import classes from "./footer.module.css";

export default function Footer() {
  // חישוב השנה הנוכחית להצגת זכויות יוצרים עדכניות
  const currentYear = new Date().getFullYear();

  return (
    <footer className={classes.footer}>
      <div className={classes.container}>
        {/* קישורי ניווט לעמודי מידע ותקנון */}
        <nav className={classes.linksWrapper} aria-label="קישורי מידע ותקנון">
          <Link to="/about" className={classes.footerLink}>
            אודות
          </Link>
          <Link to="/privacy" className={classes.footerLink}>
            מדיניות פרטיות
          </Link>
          <Link to="/contact" className={classes.footerLink}>
            צור קשר
          </Link>
          <Link to="/accessibility" className={classes.footerLink}>
            הצהרת נגישות
          </Link>
        </nav>

        {/* שורת זכויות יוצרים */}
       <div className={classes.copyrightWrapper}>
          <p className={classes.text}>
            <span>יד שנייה לסטודנטים</span> &copy; {currentYear}. כל הזכויות שמורות.
          </p>
        </div>
      </div>
    </footer>
  );
}