import stales from "../PasswordStrength/PasswordStrength.module.css";
import { FaRegCircle } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";

const PasswordStrength = ({ password }) => {
  const getPasswordStrength = (password) => ({
    length: password.length >= 8,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&]/.test(password),
  });

  const strength = getPasswordStrength(password);
  const passed = Object.values(strength).filter(Boolean).length;

  ///Рівні для Css//
  let level = "empty";
  if (passed >= 1 && passed < 3) level = "weak";
  else if (passed >= 3 && passed < 5) level = "medium";
  else if (passed === 5) level = "strong";

  return (
    <div className={stales.wrapper}>
      <div className={`${stales.bar} ${stales[level]}`}>
        <ul className={stales.list}>
          <li className={stales.length ? stales.ok : stales.notOk}>
            {strength.length ? (
              <FaRegCircle className={stales.iconOk} />
            ) : (
              <FaRegCircle />
            )}
          </li>
          <li className={stales.lower ? stales.ok : stales.notOk}>
            {strength.lower ? (
              <FaRegCircle className={stales.iconOk} />
            ) : (
              <FaRegCircle />
            )}
          </li>
          <li className={stales.upper ? stales.ok : stales.notOk}>
            {strength.upper ? (
              <FaRegCircle className={stales.iconOk} />
            ) : (
              <FaRegCircle />
            )}
          </li>
          <li className={stales.number ? stales.ok : stales.notOk}>
            {strength.number ? (
              <FaRegCircle className={stales.iconOk} />
            ) : (
              <FaRegCircle />
            )}
          </li>
          <li className={stales.special ? stales.ok : stales.notOk}>
            {strength.special ? (
              <FaRegCircle className={stales.iconOk} />
            ) : (
              <FaRegCircle />
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};
export default PasswordStrength;
