import "./CreditCard.css";

function CreditCard({
  name = "",
  number = "",
  expMonth = "",
  expYear = "",
  cvc = "",
}) {
  const displayNumber =
    number || "0000000000000000";

  const formattedNumber = displayNumber
    .padEnd(16, "0")
    .replace(/(.{4})/g, "$1 ")
    .trim();

  return (
    <div className="cards-container">

      {/* FRONT CARD */}
      <div className="credit-card front-card">
        <div className="card-title">CREDIT CARD</div>

        <div className="chip"></div>

        <div className="card-number">
          {formattedNumber}
        </div>

        <div className="card-bottom">
          <div>
            <span>Card Holder</span>
            <strong>{name || "YOUR NAME"}</strong>
          </div>

          <div>
            <span>Expires</span>
            <strong>
              {expMonth || "MM"}/{expYear || "YY"}
            </strong>
          </div>
        </div>
      </div>

      {/* BACK CARD */}
      <div className="credit-card back-card">

        <div className="magnetic-strip"></div>

        <div className="signature-area">
          <span>AUTHORIZED SIGNATURE</span>
          <div className="signature">
            {name || "CARD HOLDER"}
          </div>

          <div className="cvc-box">
            {cvc || "000"}
          </div>
        </div>

        <p className="back-text">
          This card is property of the issuing bank.
          If found, please return it to the bank.
        </p>

        <div className="back-logo">
          VISA
        </div>
      </div>

    </div>
  );
}

export default CreditCard;