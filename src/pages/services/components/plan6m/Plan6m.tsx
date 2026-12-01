import React from "react";
import "./Plan6m.scss";

const Plan6m: React.FC = () => {
  const plans = [
    {
      title: "INICIAL",
      items: [
        { months: "6", price: "AGOTADO" },
        { months: "12", price: "AGOTADO" },
        { months: "18", price: "AGOTADO" },
        { months: "24", price: "AGOTADO" },
      ],
    },
    {
      title: "ESTANDAR",
      items: [
        { months: "6", price: "$340.000.-" },
        { months: "12", price: "$620.000.-" },
        { months: "18", price: "AGOTADO" },
        { months: "24", price: "AGOTADO" },
      ],
    },
    {
      title: "PREMIUM",
      items: [
        { months: "6", price: "$630.000.-" },
        { months: "12", price: "AGOTADO" },
        /*{ months: "12", price: "$1200.000.-" },*/
      ],
    },
  ];

  return (
    <section className="plan6m bg-1">
      <div className="container">
        <div className="row">
          {plans.map((plan, idx) => (
            <div key={idx} className="col-12 col-md-6 col-xl-4">
              <h2 className="plan6m__title">{plan.title}</h2>
              <div className="sub-description">
                <div className="plan-6m-title">PRODUCCIONES</div>
                <div className="plan-6m-title">VALOR MENSUAL</div>
              </div>
              <div className="plan6m__items">
                {plan.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="plan6m__item">
                    <span className="plan6m__cant">{item.months}</span>
                    <span className="plan6m__price">{item.price}</span>
                  </div>
                ))}
              </div>
              <a href={'https://api.whatsapp.com/send?phone=542236674588&text=Hola! Estoy interesado en adquirir el plan 6m ' + plan.title }
                      target="_blank">
                SOLICITAR PLAN ↗
              </a>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plan6m;
